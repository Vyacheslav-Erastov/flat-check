"""Module with Users endpoints and router"""

from datetime import timedelta
from fastapi import APIRouter, HTTPException
from shared.database import crud
from ..deps import CurrentUser, SessionDep
from shared.core import security
from shared.core.config import settings
from shared.models import (
    Token,
    UserCreate,
    UserIn,
    UserOut,
)

router = APIRouter()


@router.get("/me")
def get_me(current_user: CurrentUser) -> UserOut:
    """Endpoint to get currnet user by token

    Args:
        current_user (CurrentUser): Current user

    Returns:
        UserOut: Info about current user
    """
    return current_user


@router.post("/signup", response_model=UserOut)
def signup_user(db: SessionDep, user_in: UserIn) -> UserOut:
    """Endpoint to signup user

    Args:
        db (SessionDep): DB Session
        user_in (UserIn): User credentials

    Raises:
        HTTPException: If user with currnet username already exists

    Returns:
        UserOut: Created user
    """
    user = crud.get_user_by_email(session=db, email=user_in.email)
    if user:
        raise HTTPException(
            status_code=400,
            detail={"message": "Пользователь с данным именем уже существует"},
        )
    user_create = UserCreate(
        email=user_in.email,
        hashed_password=security.get_password_hash(user_in.password),
    )
    user = crud.create_user(session=db, user_create=user_create)
    db.commit()
    db.refresh(user)
    return user


@router.post("/signin")
def signin_user(db: SessionDep, user_in: UserIn):
    """Endpoint to signin user

    Args:
        db (SessionDep): DB Session

    Raises:
        HTTPException: If current user is not exists
    """
    user = security.authenticate(db=db, email=user_in.email, password=user_in.password)
    if not user:
        raise HTTPException(
            status_code=400,
            detail={"message": "Неверное имя пользователя или пароль"},
        )
    otp = security.generate_otp()
    security.send_otp(otp=otp, email=user.email)
    return f"Код отправлен на email {user.email}"


@router.post("/verify-otp/")
async def verify_otp(db: SessionDep, payload: security.VerifyOtp):
    if not security.verify_otp(payload=payload):
        pass
    user = crud.get_user_by_email(session=db, email=payload.email)
    access_token_expires = timedelta(minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES)
    token = Token(
        access_token=security.create_access_token(
            user.id, expires_delta=access_token_expires
        )
    )
    return token

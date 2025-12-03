"""Module with all dependencies for FastAPI DI endpoints"""

from collections.abc import Generator
from typing import Annotated

import jwt
from fastapi import Depends, HTTPException
from fastapi.security import HTTPBearer, OAuth2PasswordBearer
from jwt.exceptions import InvalidTokenError
from pydantic import ValidationError
from sqlmodel import Session

from shared.core import security
from shared.core.config import settings
from shared.database.session import engine
from shared import models

# reusable_oauth2 = OAuth2PasswordBearer(tokenUrl=f"{settings.API_PATH}/users/signin")

oauth2_scheme = HTTPBearer()


def get_db() -> Generator[Session, None, None]:
    """Function to genarte DB sessions

    Yields:
        Generator[Session, None, None]: DB Session generator
    """
    with Session(engine) as db:
        yield db


SessionDep = Annotated[Session, Depends(get_db)]
TokenDep = Annotated[str, Depends(oauth2_scheme)]


def get_current_user(db: SessionDep, token: TokenDep) -> models.User:
    """Function to get current user

    Args:
        db (SessionDep): DB Session
        token (TokenDep): JWT token

    Raises:
        HTTPException: If JWT token not valid or token payoload not valid
        HTTPException: If user for this JWT token not found

    Returns:
        User: Currnet user
    """
    try:
        if type(token) != str:
            token = token.credentials
        payload = jwt.decode(
            token, settings.SECRET_KEY, algorithms=[security.ALGORITHM]
        )
        token_data = models.TokenPayload(**payload)
    except (InvalidTokenError, ValidationError) as e:
        raise HTTPException(
            status_code=401,
            detail="Could not validate credentials",
        ) from e
    user = db.get(models.User, token_data.sub)
    if not user:
        raise HTTPException(status_code=401, detail="User not found")
    return user


CurrentUser = Annotated[models.User, Depends(get_current_user)]

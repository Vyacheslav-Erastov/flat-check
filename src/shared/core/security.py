"""Module for security plane of API"""

from datetime import datetime, timedelta, timezone
import random
from typing import Any

import jwt
from passlib.context import CryptContext
from pydantic import BaseModel, EmailStr
import redis
from sqlmodel import Session
from shared.database import crud
from shared.core.config import RedisType, settings
from shared.models import User

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

ALGORITHM = "HS256"


import smtplib
from email.message import EmailMessage


class VerifyOtp(BaseModel):
    email: EmailStr
    otp: str


class InvalidOTP(Exception):
    pass


class OTPNotFound(Exception):
    pass


redis_otp = redis.from_url(settings.get_redis_uri(RedisType.OTP), decode_responses=True)

OTP_EXPIRE_SECONDS = 300


def generate_otp():
    return str(random.randint(100000, 999999))


def send_otp(otp: str, email: EmailStr):
    key = f"otp:{email}"
    redis_otp.set(key, otp, ex=OTP_EXPIRE_SECONDS)
    msg = EmailMessage()
    msg.set_content(f"Код подтверждения: {otp}")
    msg["Subject"] = "Код подтверждения в приложении FlatCheck"
    msg["From"] = "flat_check@example.com"
    msg["To"] = email
    with smtplib.SMTP(settings.SMTP_HOST, settings.SMTP_PORT) as smtp:
        smtp.send_message(msg)
    print("Письмо отправлено в MailHog")
    # send_mail_via_mailhog(_to=email, subject="OTP Code", msg=f"OTP Code is: {otp}")
    return True


def verify_otp(payload: VerifyOtp):
    key = f"otp:{payload.email}"
    stored_otp = redis_otp.get(key)
    if stored_otp is None:
        raise OTPNotFound("OTP истек или не найден")
    if stored_otp != payload.otp:
        raise InvalidOTP("Неверный OTP")
    redis_otp.delete(key)
    return True


def create_access_token(subject: str | Any, expires_delta: timedelta) -> str:
    """Function to create JWT token by string

    Args:
        subject (str | Any): Unique value with str formatting
        expires_delta (timedelta): Token expires time

    Returns:
        str: JWT token
    """
    expire = datetime.now(timezone.utc) + expires_delta
    to_encode = {"exp": expire, "sub": str(subject)}
    encoded_jwt = jwt.encode(to_encode, settings.SECRET_KEY, algorithm=ALGORITHM)
    return encoded_jwt


def verify_password(plain_password: str, hashed_password: str) -> bool:
    """Function to verify password with hashed

    Args:
        plain_password (str): Plain password
        hashed_password (str): Hashed password

    Returns:
        bool: Is password verified
    """
    return pwd_context.verify(plain_password, hashed_password)


def get_password_hash(password: str) -> str:
    """Function to get password hash

    Args:
        password (str): Plain password

    Returns:
        str: Hashed password
    """
    return pwd_context.hash(password)


def authenticate(db: Session, email: EmailStr, password: str) -> User | None:
    """Function to authenticate User by username and password

    Args:
        db (Session): DB Session
        username (str): User name
        password (str): User password

    Returns:
        User | None: User if verified username and password
    """
    db_user = crud.get_user_by_email(session=db, email=email)
    if not db_user:
        return None
    if not verify_password(password, db_user.hashed_password):
        return None
    return db_user

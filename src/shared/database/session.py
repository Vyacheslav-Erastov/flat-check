"""Module for DB initialization"""

from sqlmodel import create_engine

from shared.core.config import settings


engine = create_engine(str(settings.SQLALCHEMY_DATABASE_URI))

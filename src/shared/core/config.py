"""Module with all FastAPI and Worker configuration based on Pydantic Settings"""

from enum import Enum
import os
from pathlib import Path
import secrets
from pydantic import PostgresDsn, computed_field
from pydantic_core import MultiHostUrl
from pydantic_settings import BaseSettings, SettingsConfigDict


class RedisType(str, Enum):
    """
    Class that provides redis DB num

    Args:
        (str, Enum): String Enum Generic

    Attrs:
        BROCKER (0): DB for broker
        BACKEND (1): DB for backend
        CHANNEL (2): DB for events channel
    """

    BROCKER = 0
    BACKEND = 1
    CHANNEL = 2
    OTP = 3


class Settings(BaseSettings):
    """Class for store all settings and environment

    Args:
        BaseSettings (BaseSettings): Base Pydantic Settings

    Returns:
        Settings: Settings object with all configuration
    """

    model_config = SettingsConfigDict(
        env_file=(".env", os.path.join(Path(os.getcwd()).parent.absolute(), ".env")),
        env_ignore_empty=True,
        extra="ignore",
    )

    ENVIRONMENT: str = "LOCAL"

    EXEC_LEVEL: str = "DEV"

    API_PATH: str = "/api"
    API_HOST: str = "0.0.0.0"
    API_PORT: int = 8000

    SECRET_KEY: str = "8PNTpI1wzoc0QRT3O3UKeKZzCHzVFTTxCzb__IkMfLE"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60 * 24 * 8

    POSTGRES_PORT: int = 5432
    POSTGRES_USER: str = "postgres"
    POSTGRES_PASSWORD: str = "postgres"
    POSTGRES_DB: str = "flat_check"

    RMQ_PORT: int = 5672
    RMQ_USER: str = "rmq_user"
    RMQ_PASSWORD: str = "rmq_password"

    SMTP_PORT: int = 1025

    REDIS_PORT: int = 6379

    MANTICORE_PORT: int = 9308

    @computed_field
    @property
    def POSTGRES_HOST(self) -> str:
        """Property method to calculate Postgres host

        Returns:
            str: Postgres host
        """
        if self.ENVIRONMENT != "CONTAINER":
            return "localhost"
        return "db"

    @computed_field
    @property
    def SMTP_HOST(self) -> str:
        """Property method to calculate Postgres host

        Returns:
            str: Postgres host
        """
        if self.ENVIRONMENT != "CONTAINER":
            return "localhost"
        return "mailhog"

    @computed_field
    @property
    def RMQ_HOST(self) -> str:
        """Property method to calculate Postgres host

        Returns:
            str: Postgres host
        """
        if self.ENVIRONMENT != "CONTAINER":
            return "localhost"
        return "queue"

    @computed_field
    @property
    def REDIS_HOST(self) -> str:
        """Property method to calculate Redis host

        Returns:
            str: Redis host
        """
        if self.ENVIRONMENT != "CONTAINER":
            return "localhost"
        return "redis"

    @computed_field
    @property
    def MANTICORE_HOST(self) -> str:
        """Property method to calculate Manticore host

        Returns:
            str: Manticore host
        """
        if self.ENVIRONMENT != "CONTAINER":
            return "localhost"
        return "manticore"

    @computed_field
    @property
    def SQLALCHEMY_DATABASE_URI(self) -> PostgresDsn:
        """Property method to calculate Potgres URI

        Returns:
            PostgresDsn: Postgres URI
        """
        return MultiHostUrl.build(
            scheme="postgresql+psycopg",
            username=self.POSTGRES_USER,
            password=self.POSTGRES_PASSWORD,
            host=self.POSTGRES_HOST,
            port=self.POSTGRES_PORT,
            path=self.POSTGRES_DB,
        )
        # return "sqlite:///test.db"

    def get_redis_uri(self, _type: RedisType) -> str:
        """Method to calculate Redis URI

        Returns:
            str: Redis URI
        """
        redis_dsn = f"redis://{self.REDIS_HOST}:{self.REDIS_PORT}/{_type}"

        return redis_dsn

    # FIRST_SUPERUSER: str = "admin"
    # FIRST_SUPERUSER_PASSWORD: str = "admin"


settings = Settings()

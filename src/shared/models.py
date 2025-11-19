"""Module for Data Models"""

from enum import Enum
from uuid import UUID, uuid4

from pydantic import EmailStr
from sqlmodel import JSON, Field, Relationship, SQLModel
from shared.const import HouseMaterialType, MetroStation


class UserBase(SQLModel):
    """Class that provides base User attrs

    Args:
        (SQLModel): Parent class for objects validation

    Attrs:
        username (str): User email
    """

    email: EmailStr


class UserIn(UserBase):
    """Class that provides User Input Schema

    Args:
        (UserBase): Parent class with base User attrs

    Attrs:
        password (str): User password
    """

    password: str = Field(min_length=4)


class UserOut(UserBase):
    """Class that provides User Output Schema

    Args:
        (UserBase): Parent class with base User attrs

    Attrs:
        id (UUID): User ID
    """

    id: UUID


class UserCreate(UserBase):
    """Class that provides User Create Schema

    Args:
        (UserBase): Parent class with base User attrs

    Attrs:
        hashed_password (str): User hashed password
    """

    hashed_password: str


class User(UserCreate, table=True):
    """Class that provides User Table metadata

    Args:
        (UserCreate): Parent class with create User attrs

    Attrs:
        id (UUID): User ID. Defaults to uuid4().
    """

    __tablename__ = "users"

    id: UUID = Field(default_factory=uuid4, primary_key=True)


class Token(SQLModel):
    """Class that provides JWT token schema

    Args:
        (SQLModel): Parent class for objects validation

    Attrs:
        access_token (str): JWT token
        token_type (str): JWT token type. Defaults to 'bearer'.
    """

    access_token: str
    token_type: str = "bearer"


class TokenPayload(SQLModel):
    """Class that provides JWT token payload schema

    Args:
        (SQLModel): Parent class for objects validation

    Attrs:
        sub (UUID): Subject ID of JWT token
    """

    sub: UUID | None = None


class SearchParamsBase(SQLModel):
    rooms: list = Field(sa_type=JSON, default=["all"])
    is_by_homeowner: bool | None = None
    min_price: int | None = None
    max_price: int | None = None
    min_balconies: int | None = None
    have_loggia: bool | None = None
    min_house_year: int = 1500
    max_house_year: int = 2030
    min_floor: int | None = None
    max_floor: int | None = None
    min_total_floor: int | None = None
    max_total_floor: int | None = None
    house_material_type: HouseMaterialType | None = None
    metro_station: MetroStation | None = None
    metro_foot_minute: int | None = None


class SearchParamsCreate(SearchParamsBase):
    user_id: UUID = Field(foreign_key="users.id", ondelete="CASCADE")
    name: str
    description: str | None = None


class SearchParams(SearchParamsCreate, table=True):
    __tablename__ = "search_params"

    id: UUID = Field(primary_key=True, default_factory=uuid4)
    tasks: list["Task"] = Relationship(back_populates="search_params")


class TaskStatus(Enum):
    PROCESSING = "PROCESSING"
    COMPLETED = "COMPLETED"
    FAILED = "FAILED"


class TaskBase(SQLModel):
    name: str
    status: TaskStatus = TaskStatus.PROCESSING
    description: str | None = None


class TaskCreate(TaskBase):
    user_id: UUID = Field(foreign_key="users.id", ondelete="CASCADE")
    search_params_id: UUID = Field(foreign_key="search_params.id")


class TaskIn(TaskBase):
    search_params_id: UUID | None = None
    search_params: SearchParamsBase | None = None


class Task(TaskCreate, table=True):
    __tablename__ = "tasks"

    id: UUID = Field(primary_key=True, default_factory=uuid4)
    search_params: SearchParams = Relationship(back_populates="tasks")
    advertisements: list["Advertisement"] = Relationship(back_populates="task")


class TaskOut(TaskCreate):
    id: UUID
    search_params: SearchParams
    advertisements: list["Advertisement"]


class AdvertisementBase(SQLModel):
    author: str
    author_type: str
    url: str
    location: str
    deal_type: str
    accommodation_type: str
    floor: int
    floors_count: int
    rooms_count: int
    total_meters: float
    price_per_month: int
    commissions: int
    district: str
    street: str
    house_number: str
    underground: str


class AdvertisementCreate(AdvertisementBase):
    task_id: UUID = Field(foreign_key="tasks.id")
    verdict: str
    predicted_price: int


class Advertisement(AdvertisementCreate, table=True):
    __tablename__ = "advertisements"

    id: UUID = Field(primary_key=True, default_factory=uuid4)
    task: Task = Relationship(back_populates="advertisements")

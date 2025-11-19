from uuid import UUID
from pydantic import EmailStr
from sqlmodel import Session, select

from shared import models

def get_user_by_email(session: Session, email: EmailStr):
    stmt = select(models.User).where(models.User.email == email)
    return session.scalars(stmt).first()


def create_user(session: Session, user_create: models.UserCreate):
    user = models.User.model_validate(user_create)
    session.add(user)
    return user


def create_task(session: Session, task_create: models.TaskCreate):
    task = models.Task.model_validate(task_create)
    session.add(task)
    return task


def get_tasks_by_user_id(session: Session, user_id: UUID):
    stmt = select(models.Task).where(models.Task.user_id == user_id)
    return session.scalars(stmt).all()


def create_search_params(
    session: Session, search_params_create: models.SearchParamsCreate
):
    search_params = models.SearchParams.model_validate(search_params_create)
    session.add(search_params)
    return search_params


def create_advertisement(
    session: Session, advertisement_create: models.AdvertisementCreate
):
    advertisement = models.Advertisement.model_validate(advertisement_create)
    session.add(advertisement)
    return advertisement

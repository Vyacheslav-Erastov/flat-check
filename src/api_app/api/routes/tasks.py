"""Module with Tasks endpoints and router"""

from uuid import UUID
from fastapi import APIRouter, HTTPException
from shared.database import crud
from ..deps import CurrentUser, SessionDep
from shared import models
from shared.adapters import publisher
from api_app.adapters.websocket_manager import ws_manager
from api_app.schemas.websocket import WebSocketMessage, WebSocketEvent

router = APIRouter()


@router.post("/", response_model=models.TaskOut)
def create_task(
    current_user: CurrentUser, db: SessionDep, task_in: models.TaskIn
) -> models.TaskOut:
    if task_in.search_params is None and task_in.search_params_id is None:
        raise HTTPException(
            status_code=400,
            detail="Необходимо указать новые параметры для поиска или ID существующих параметров для поиска",
        )
    if task_in.search_params_id:
        search_params = db.get(models.SearchParams, task_in.search_params_id)
        if search_params is None:
            raise HTTPException(
                status_code=404,
                detail="Параметры с данным ID не найдены!",
            )
        if search_params.user_id != current_user.id:
            raise HTTPException(
                status_code=403,
                detail="Пользователь не имеет доступ к данному набору параметров",
            )
    else:
        search_params = crud.create_search_params(
            session=db,
            search_params_create=models.SearchParamsCreate(
                **task_in.search_params.model_dump(),
                name=f"{task_in.name}_params",
                description=task_in.description,
                user_id=current_user.id,
            ),
        )
        db.commit()
        db.refresh(search_params)
    task = crud.create_task(
        session=db,
        task_create=models.TaskCreate(
            name=task_in.name,
            description=task_in.description,
            search_params_id=search_params.id,
            user_id=current_user.id,
        ),
    )
    db.commit()
    db.refresh(task)
    publisher.publish_message(
        "task_queue", models.TaskOut.model_validate(task).model_dump_json()
    )
    ws_manager.add_send_message(
        message=WebSocketMessage(
            event=WebSocketEvent.TASK_CREATED,
            display_message=f"Задача {task.name} успешно создана",
        ),
        user_id=current_user.id,
    )
    return task


@router.get("/", response_model=list[models.TaskOut])
def read_tasks(current_user: CurrentUser, db: SessionDep):
    return crud.get_tasks_by_user_id(session=db, user_id=current_user.id)


@router.get("/{id}", response_model=models.TaskOut)
def read_task(current_user: CurrentUser, db: SessionDep, id: UUID):
    task = db.get(models.Task, id)
    if task is None:
        raise HTTPException(
            status_code=404,
            detail="Задача не найдена",
        )
    if task.user_id != current_user.id:
        raise HTTPException(
            status_code=403,
            detail="Пользователь не имеет доступ к данной задаче",
        )
    return task

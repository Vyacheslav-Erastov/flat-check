"""Module for WebSocket payload models"""

from enum import Enum
from pydantic import BaseModel


class WebSocketEvent(str, Enum):
    """Class that provides WebSocket events"""

    SUBSCRIBE = "SUBSCRIBE"
    UNSUBSCRIBE = "UNSUBSCRIBE"
    TASK_CREATED = "TASK_CREATED"
    TASK_COMPLETED = "TASK_COMPLETED"
    TASK_FAILED = "TASK_FAILED"
    TASK_UPDATED = "TASK_UPDATED"
    TASK_DELETED = "TASK_DELETED"


class WebSocketMessage(BaseModel):
    """Class that provides structure of WebSocket meassage

    Args:
        (SQLModel): Parent class for objects validation

    Attrs:
        event (WebSocketEvent): WebSocket event
        payload: (dict | str | list | None): WebSocket message payload
    """

    event: WebSocketEvent
    payload: dict | str | list | None = None
    display_message: str | None = None

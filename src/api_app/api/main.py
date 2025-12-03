"""Module with initialize main API router"""

from fastapi import APIRouter

from .routes import users, tasks, websockets

api_router = APIRouter()
api_router.include_router(users.router, prefix="/users", tags=["users"])
api_router.include_router(tasks.router, prefix="/tasks", tags=["tasks"])
api_router.include_router(websockets.router, prefix="/ws", tags=["ws"])

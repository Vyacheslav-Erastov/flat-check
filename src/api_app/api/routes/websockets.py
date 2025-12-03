"""Module with WebSocket endpoints and router"""

from fastapi import APIRouter
from starlette.websockets import WebSocket, WebSocketDisconnect

from api_app.adapters.websocket_manager import ws_manager
from api_app.api.deps import SessionDep, get_current_user

router = APIRouter()


@router.websocket("/{token}")
async def websocket_endpoint(websocket: WebSocket, token: str, db: SessionDep):
    """Endpoint to establish websocket connection by user ID

    Args:
        websocket (WebSocket): WebSocket connection
        token (str): User JWT token
        db (Session): DB Session
    """
    current_user = get_current_user(db=db, token=token)
    await ws_manager.connect(websocket, current_user.id)
    try:
        while True:
            await websocket.receive_json()
    except WebSocketDisconnect:
        ws_manager.disconnect(websocket, current_user.id)

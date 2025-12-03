"""Module for manage websocket connections"""

import logging
from uuid import UUID
import traceback
from fastapi import WebSocket
import asyncio

from api_app.schemas.websocket import WebSocketMessage

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

class WebsocketManager:
    """Class for manage websocket connections"""

    def __init__(self):
        self.active_connections: dict[UUID, list[WebSocket]] = {}

    def add_send_message(self, message: WebSocketMessage, user_id: UUID | None):
        asyncio.run(self.send_message(message=message, user_id=user_id))

    async def send_message(self, message: WebSocketMessage, user_id: UUID | None):
        """Method to send message to user

        Args:
            message (WebSocketMessage): WebSocket message
            user_id (UUID): User ID
        """
        message = WebSocketMessage.model_validate(message)
        logger.info(self.active_connections)
        try:
            if user_id is None:
                await self.broadcast(message=message)
            else:
                for connection in self.active_connections[user_id]:
                    await connection.send_json(message.model_dump(mode="json"))
        except Exception as e:
            traceback.print_exception(e)

    async def connect(self, websocket: WebSocket, user_id: UUID):
        """Method to establish connection to user

        Args:
            websocket (WebSocket): WebSocket connection
            user_id (UUID): User ID
        """
        await websocket.accept()
        self.active_connections.setdefault(user_id, []).append(websocket)

    def disconnect(self, websocket: WebSocket, user_id: UUID):
        """Method to close connection to user

        Args:
            websocket (WebSocket): WebSocket connection
            user_id (UUID): User ID
        """
        self.active_connections[user_id].remove(websocket)

    async def broadcast(self, message: WebSocketMessage):
        """Method to send message to all active connections

        Args:
            message (WebSocketMessage): WebSocket message
        """
        for _id, connections in self.active_connections.items():
            try:
                for connection in connections:
                    await connection.send_json(message.model_dump(mode="json"))
            except Exception as e:
                traceback.print_exception(e)


ws_manager = WebsocketManager()

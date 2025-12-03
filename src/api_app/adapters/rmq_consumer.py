import json
import logging
from threading import Thread
from uuid import UUID
import pika
from api_app.schemas.websocket import WebSocketMessage
from api_app.adapters.websocket_manager import ws_manager
from shared.core.config import settings


def handle_task_event(data: dict):
    logger.info(data)
    message = WebSocketMessage.model_validate(data)
    ws_manager.add_send_message(message=message, user_id=UUID(data["user_id"]))


queues = {"task_events": handle_task_event}

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)


class RMQConsumer:
    def __init__(self):
        self._queues: dict = queues
        self._connection = None
        self._channel = None
        self._thread = None

    def _callback(self, ch, method, properties, body):
        try:
            data = json.loads(body.decode())
            self._queues[method.routing_key](data)
        except Exception as e:
            logger.exception(e)

    def _consume(self):
        credentials = pika.PlainCredentials(settings.RMQ_USER, settings.RMQ_PASSWORD)
        self._connection = pika.BlockingConnection(
            pika.ConnectionParameters(
                host=settings.RMQ_HOST, port=settings.RMQ_PORT, credentials=credentials
            )
        )
        self._channel = self._connection.channel()

        for queue in self._queues.keys():
            self._channel.queue_declare(queue=queue)
            self._channel.basic_consume(queue=queue, on_message_callback=self._callback)

        print("Starting pika consumer loop...")
        self._channel.start_consuming()

    def start(self):
        self._thread = Thread(target=self._consume, daemon=True)
        self._thread.start()

    def stop(self):
        if self._channel and self._channel.is_open:
            self._channel.stop_consuming()
        if self._connection and self._connection.is_open:
            self._connection.close()
        if self._thread and self._thread.is_alive():
            self._thread.join(timeout=5)

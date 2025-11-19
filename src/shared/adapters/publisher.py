import pika
from shared.core.config import settings


def publish_message(queue: str, body):
    credentials = pika.PlainCredentials(
        username=settings.RMQ_USER, password=settings.RMQ_PASSWORD
    )
    connection = pika.BlockingConnection(
        pika.ConnectionParameters(
            settings.RMQ_HOST, settings.RMQ_PORT, credentials=credentials
        )
    )
    channel = connection.channel()

    channel.queue_declare(queue=queue)
    channel.basic_publish(exchange="", routing_key=queue, body=body)

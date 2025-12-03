import json
import logging
import pika, sys, os

from sqlmodel import Session

from shared.database.session import engine
from shared.database import crud
from shared.core.config import settings
from shared.adapters import publisher
from .modules import parser, ml
from shared import models

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)


def handle_task(channel, method_frame, _, body):
    data = json.loads(body.decode())
    try:
        logger.info(data["search_params"])

        search_results = parser.parse_cian_apartments(data["search_params"])

        logger.info(search_results)

        model = ml.train_model(search_results)

        advertisement_results = ml.get_results(model=model, data=search_results)

        with Session(engine) as session:
            for res in advertisement_results:
                crud.create_advertisement(
                    session=session,
                    advertisement_create=models.AdvertisementCreate(
                        **res, task_id=data["id"]
                    ),
                )
            task = session.get(models.Task, data["id"])
            task.status = models.TaskStatus.COMPLETED
            session.commit()
        publisher.publish_message(
            queue="task_events",
            body=json.dumps(
                {
                    "event": "TASK_COMPLETED",
                    "task_id": data["id"],
                    "user_id": data["search_params"]["user_id"],
                }
            ),
        )

    except Exception as e:
        with Session(engine) as session:
            task = session.get(models.Task, data["id"])
            task.status = models.TaskStatus.FAILED
            session.commit()
        publisher.publish_message(
            queue="task_events",
            body=json.dumps(
                {
                    "event": "TASK_FAILED",
                    "task_id": data["id"],
                    "user_id": data["user_id"],
                }
            ),
        )
        logger.exception(e)


def main():
    credentials = pika.PlainCredentials(settings.RMQ_USER, settings.RMQ_PASSWORD)
    connection = pika.BlockingConnection(
        pika.ConnectionParameters(
            host=settings.RMQ_HOST, port=settings.RMQ_PORT, credentials=credentials
        )
    )
    channel = connection.channel()
    queue = "task_queue"
    channel.queue_declare(queue=queue)

    channel.basic_consume(
        queue=queue,
        on_message_callback=handle_task,
        auto_ack=True,
    )

    print(" [*] Waiting for messages. To exit press CTRL+C")
    channel.start_consuming()


if __name__ == "__main__":
    try:
        main()
    except KeyboardInterrupt:
        print("Interrupted")
        try:
            sys.exit(0)
        except SystemExit:
            os._exit(0)

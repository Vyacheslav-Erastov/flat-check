import asyncio
from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import uvicorn

from shared.core.config import settings
from api_app.adapters.rmq_consumer import RMQConsumer
from .api.main import api_router


@asynccontextmanager
async def lifespan(_: FastAPI):
    consumer = RMQConsumer()
    consumer.start()

    try:
        yield
    finally:
        pass
        loop = asyncio.get_event_loop()
        await loop.run_in_executor(None, consumer.stop)


app = FastAPI(lifespan=lifespan)

origins = ["*"]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(api_router)


if __name__ == "__main__":
    uvicorn.run(
        "api_app.main:app",
        host="0.0.0.0",
        port=settings.API_PORT,
        log_level="info",
        reload=True,
    )

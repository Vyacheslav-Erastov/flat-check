from fastapi import FastAPI
import uvicorn

from shared.core.config import settings
from .api.main import api_router

app = FastAPI()


app.include_router(api_router)


if __name__ == "__main__":
    uvicorn.run(
        "api_app.main:app",
        host="0.0.0.0",
        port=settings.API_PORT,
        log_level="info",
        reload=True,
    )

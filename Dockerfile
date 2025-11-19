FROM python:3.10-slim

WORKDIR /app

COPY requirements.txt .

RUN apt update && apt install git -y
RUN pip install --no-cache-dir -r requirements.txt

RUN mkdir -p /src
COPY src/ /src/

WORKDIR /src

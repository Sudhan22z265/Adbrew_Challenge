FROM python:3.8

WORKDIR /src

COPY requirements.txt /src/

RUN pip install --no-cache-dir -r requirements.txt

COPY rest/ /src/rest/

WORKDIR /src/rest

EXPOSE 8000

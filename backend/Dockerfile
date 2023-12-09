
FROM node:18-alpine

RUN mkdir app

WORKDIR /app

COPY package*.json ./

RUN npm ci

COPY . ./

RUN npm install esm

RUN npm i node-telegram-bot-api

RUN npm install -g pm2

ENV HOST=0.0.0.0

CMD ["pm2", "start", "./index.js", "--watch"]
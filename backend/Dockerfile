FROM node:18-alpine

RUN mkdir app

WORKDIR /app

COPY package*.json ./

RUN npm ci

COPY . ./

RUN npm install esm

RUN npm i node-telegram-bot-api

ENV HOST=0.0.0.0

# PM2 o'rnatish
RUN npm install pm2 -g

# PM2 konfiguratsiya faylini nusxa olish
COPY ecosystem.config.js .

# Node.js buyruqini PM2 bilan almashtirish
CMD ["pm2-runtime", "start", "ecosystem.config.js", "--watch"]
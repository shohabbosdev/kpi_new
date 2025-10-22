FROM node:18

RUN mkdir app

WORKDIR /app

COPY package*.json ./

RUN npm ci

COPY . ./

ENV HOST=0.0.0.0

CMD ["npm", "run", "start"]
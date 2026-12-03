ARG NODE_VERSION=24.13.0-alpine

FROM node:${NODE_VERSION} AS dev

WORKDIR /App

COPY package*.json ./

RUN npm install

COPY . .

RUN chown -R node:node /App

USER node

EXPOSE 5173

CMD ["npm","run","dev","--","--host","0.0.0.0"]





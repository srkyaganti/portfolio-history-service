FROM node:18-bullseye-slim AS build

USER root

WORKDIR /usr/src/app

COPY package.json yarn.lock ./

RUN yarn install --frozen-lockfile

copy . .

RUN yarn prisma:generate

RUN yarn build

RUN rm -rf node_modules

RUN yarn install --prod --frozen-lockfile

RUN yarn prisma:generate

RUN apt-get update -y && apt-get install -y openssl

USER node

FROM gcr.io/distroless/nodejs:18

COPY --from=build /etc/ssl/ /etc/ssl/

COPY --from=build /usr/src/app /usr/src/app

WORKDIR /usr/src/app

EXPOSE 3030

CMD ["dist/src/index.js"]
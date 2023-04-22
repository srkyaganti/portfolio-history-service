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

USER node

FROM gcr.io/distroless/nodejs:18

COPY --from=build /usr/src/app /usr/src/app

COPY --from=build /lib/x86_64-linux-gnu/libz.so.1 /lib/x86_64-linux-gnu/libz.so.1

WORKDIR /usr/src/app

EXPOSE 3030

CMD ["dist/src/index.js"]
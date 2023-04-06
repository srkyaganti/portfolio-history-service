FROM node:18-bullseye-slim AS build

USER root

WORKDIR /usr/src/app

COPY package.json ./
COPY yarn.lock ./

# Download all dependencies to compile the app
RUN yarn install --frozen-lockfile

COPY . /usr/src/app

# Generate Prisma artifacts
RUN yarn prisma:generate

# Compile the app
RUN yarn build

# Remove all dependencies
RUN rm -rf node_modules

# Download only production dependencies
RUN yarn install --prod --frozen-lockfile

# Generate Prisma Client for production
RUN yarn prisma:generate

USER node

FROM gcr.io/distroless/nodejs:18

COPY --from=build /usr/src/app /usr/src/app

# copy libz.so.1 from Debian, which was causing the
# "Library may be corrupt" error
COPY --from=build /lib/x86_64-linux-gnu/libz.so.1 /lib/x86_64-linux-gnu/libz.so.1

WORKDIR /usr/src/app

EXPOSE 3030

CMD ["dist/src/index.js"]
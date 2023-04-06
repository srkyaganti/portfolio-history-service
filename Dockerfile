FROM node:18-bullseye-slim AS build

WORKDIR /usr/src/app

COPY package.json ./
COPY yarn.lock ./

# Download all dependencies to compile the app
RUN yarn install --frozen-lockfile

# Giving permissions to docker user to access node_modules/prisma
RUN chown -R node_modules/prisma node:node

COPY . /usr/src/app
g
# Compile the app
RUN yarn build

# Remove all dependencies
RUN rm -rf node_modules

# Download only production dependencies
RUN yarn install --prod --frozen-lockfile

# Generate Prisma Client for production
RUN yarn prisma:generate

FROM gcr.io/distroless/nodejs:18

COPY --from=build /usr/src/app /usr/src/app

WORKDIR /usr/src/app

EXPOSE 3030

CMD ["dist/src/index.js"]
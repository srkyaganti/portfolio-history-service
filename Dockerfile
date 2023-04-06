FROM node:18-slim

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

EXPOSE 3030

USER node

CMD ["node", "dist/src/index.js"]
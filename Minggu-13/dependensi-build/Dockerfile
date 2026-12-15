FROM node:24.15.0-bookworm-slim AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY build.mjs ./
COPY src/ src/
RUN npm run build

FROM node:24.15.0-bookworm-slim
WORKDIR /app
COPY --from=build --chown=node:node /app/dist/index.cjs ./index.cjs
USER node
ENTRYPOINT ["node", "index.cjs"]

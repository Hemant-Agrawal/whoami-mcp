# ---- build ----
FROM node:20-slim AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY tsconfig.json ./
COPY src ./src
RUN npm run build

# ---- runtime ----
FROM node:20-slim AS runtime
WORKDIR /app
ENV NODE_ENV=production
ENV PORT=8080
ENV PROFILE_PATH=/app/profile.json
COPY package.json package-lock.json ./
RUN npm ci --omit=dev
COPY --from=build /app/dist ./dist
# Ship the example profile; override by mounting your own at /app/profile.json.
COPY data/profile.example.json ./profile.json

EXPOSE 8080
# Deployable Streamable-HTTP server (long-running).
CMD ["node", "dist/http-server.js"]

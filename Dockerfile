# ---- Build stage ----
FROM node:25-alpine AS build

WORKDIR /app

# Install dependencies first (better layer caching)
COPY package*.json ./
RUN npm ci --omit=dev

# ---- Runtime stage ----
FROM node:25-alpine AS runtime

# Create a non-root user for security best practice
RUN addgroup -S app && adduser -S app -G app

WORKDIR /app

ENV NODE_ENV=production
ENV PORT=3000

# Copy production dependencies and application source
COPY --from=build /app/node_modules ./node_modules
COPY package*.json ./
COPY src ./src

USER app

EXPOSE 3000

# Basic container healthcheck hitting the /health endpoint
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget --no-verbose --tries=1 --spider http://localhost:3000/health || exit 1

CMD ["node", "src/server.js"]

# ── Stage 1: Dependencies ─────────────────────────────────────────────────────
# Use the slim Alpine variant — smaller image, faster pulls
FROM node:20-alpine AS deps

WORKDIR /app

# Copy only package files first so Docker caches this layer
# If package.json hasn't changed, npm install is skipped on rebuild
COPY package*.json ./

RUN npm ci --only=production

# ── Stage 2: Builder ──────────────────────────────────────────────────────────
# Separate stage to compile TypeScript without shipping dev deps to production
FROM node:20-alpine AS builder

WORKDIR /app

COPY package*.json ./
RUN npm ci

# Copy source code and Prisma schema
COPY . .

# Generate Prisma client (must happen before tsc)
RUN npx prisma generate

# Compile TypeScript → dist/
RUN npm run build

# ── Stage 3: Production runner ────────────────────────────────────────────────
# Fresh minimal image — only compiled JS + prod dependencies
FROM node:20-alpine AS runner

WORKDIR /app

# Create a non-root user for security
# Running as root inside a container is a security risk
RUN addgroup --system --gid 1001 civicseva && \
    adduser  --system --uid 1001 civicseva

# Copy compiled output from builder stage
COPY --from=builder /app/dist ./dist

# Copy production node_modules from deps stage
COPY --from=deps /app/node_modules ./node_modules

# Copy Prisma schema + generated client (needed at runtime for DB queries)
COPY --from=builder /app/prisma ./prisma
COPY --from=builder /app/node_modules/.prisma ./node_modules/.prisma

# Copy package.json so node can resolve module metadata
COPY package.json ./

# Switch to non-root user
USER civicseva

# Expose the port the Express app listens on
EXPOSE 3000

# Health check — Docker restarts the container if this fails 3 times
HEALTHCHECK --interval=30s --timeout=10s --start-period=15s --retries=3 \
  CMD wget -qO- http://localhost:3000/health || exit 1

# Run database migrations then start the server
# Using shell form so environment variables are expanded
CMD ["sh", "-c", "npx prisma migrate deploy && node dist/server.js"]
# ==============================
# 1️⃣ Stage 1: Build the Angular SSR App
# ==============================
FROM node:20-alpine AS build

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install all dependencies
RUN npm ci

# Copy source code
COPY . .

# Build SSR (browser + server)
RUN npm run build

# ==============================
# 2️⃣ Stage 2: Run the SSR app in production
# ==============================
FROM node:20-alpine AS production

# Set working directory
WORKDIR /app

# Copy package files and install only production dependencies
COPY package*.json ./
RUN npm ci --omit=dev --ignore-scripts

# Copy the built Angular app from the previous stage
COPY --from=build /app/dist/frontend ./dist/frontend

# Expose the port where the Node SSR server will run
EXPOSE 4200

# Start the SSR Node server
CMD ["node", "dist/frontend/server/server.mjs"]
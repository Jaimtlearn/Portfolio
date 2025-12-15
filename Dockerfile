# Stage 1: Build the React Application
FROM node:20-alpine AS build

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies which are locked in package-lock.json
RUN npm ci

# Copy the rest of the application code
COPY . .

# Build the application
RUN npm run build

# Stage 2: Serve the application using Node/Vite
FROM node:20-alpine

WORKDIR /app

# Copy package.json to run scripts
COPY package*.json ./

# Install dependencies (needed for vite preview)
# We use npm ci again or copy node_modules. Copying is faster if we want devDeps (vite is a devDep).
# But usually for production we only want prod deps. 
# However, "vite preview" requires vite which is a devDependency here.
# So lets copy node_modules from build stage to save time and ensure vite is present.
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/dist ./dist

# Expose port (Vite preview defaults to 4173)
EXPOSE 5000

# Start the app using the preview script
# We override the preview script to avoid rebuilding
CMD ["npx", "vite", "preview", "--host", "--port", "5000"]

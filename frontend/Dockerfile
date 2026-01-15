# --------- Stage 1: Build React App ----------
FROM node:18-alpine AS build

WORKDIR /app

# Copy only package files first (for caching)
COPY package*.json ./

RUN npm install

# Copy rest of the code
COPY . .

# Build optimized production build
RUN npm run build


# --------- Stage 2: Serve with Nginx ----------
FROM nginx:alpine

# Remove default nginx website
RUN rm -rf /usr/share/nginx/html/*

# Copy build output from previous stage
COPY --from=build /app/build /usr/share/nginx/html

# Expose port 80
EXPOSE 80

# Start nginx
CMD ["nginx", "-g", "daemon off;"]

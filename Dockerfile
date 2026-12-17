# ==================================================================
# Dockerfile: the recipe Docker follows to build the website image.
# It uses TWO stages ("multi-stage build"):
#   Stage 1 (build): uses Node.js to turn the React source code into
#                    plain HTML, CSS and JavaScript files (the "dist" folder).
#   Stage 2 (serve): copies ONLY those finished files into a small Nginx
#                    web server. Node.js and the source code are left
#                    behind, so the final image is small and secure.
# ==================================================================

# Base images (official Docker Hub images). They can be swapped with
# --build-arg if Docker Hub is unavailable, e.g. the AWS mirror:
#   --build-arg NODE_IMAGE=public.ecr.aws/docker/library/node:22-alpine
#   --build-arg NGINX_IMAGE=public.ecr.aws/docker/library/nginx:stable-alpine
ARG NODE_IMAGE=node:22-alpine
ARG NGINX_IMAGE=nginx:stable-alpine

# ---------- Stage 1: build the website ----------
FROM ${NODE_IMAGE} AS build
WORKDIR /app

# Copy the dependency list first. Docker caches this step, so
# dependencies are only re-installed when package*.json changes.
COPY package.json package-lock.json ./
RUN npm ci

# Copy the rest of the source code and create the production build.
COPY . .
RUN npm run build

# ---------- Stage 2: serve the website with Nginx ----------
FROM ${NGINX_IMAGE}

# Replace Nginx's default settings with ours.
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy the finished website from stage 1 into Nginx's web folder.
COPY --from=build /app/dist /usr/share/nginx/html

# The container listens on port 80 inside Docker.
EXPOSE 80

# Lets Docker report whether the website is actually responding.
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -q --spider http://127.0.0.1/ || exit 1

# Run Nginx in the foreground (a container stops when its main process ends).
CMD ["nginx", "-g", "daemon off;"]

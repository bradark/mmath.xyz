# ---- Build the static bundle ----
FROM node:20-alpine AS build
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY public ./public
COPY src ./src

# Create React App bakes REACT_APP_* variables in at build time.
# On Railway, set REACT_APP_API_URL as a service variable; it is passed through as a build arg.
ARG REACT_APP_API_URL
ENV REACT_APP_API_URL=$REACT_APP_API_URL \
    GENERATE_SOURCEMAP=false
RUN npm run build

# ---- Serve it with nginx ----
FROM nginx:1.27-alpine

# The nginx image runs envsubst on /etc/nginx/templates/*.template at startup,
# which lets the server listen on Railway's injected PORT.
COPY nginx.conf.template /etc/nginx/templates/default.conf.template
COPY --from=build /app/build /usr/share/nginx/html

ENV PORT=80
EXPOSE 80

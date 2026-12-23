
# --------------------------------
# Stage 1: Build application
# --------------------------------
FROM node:22-alpine AS builder

WORKDIR /app

COPY package*.json ./

COPY . .

RUN npm ci

RUN npm run build


# --------------------------------
# Stage 2: Nginx runtime
# --------------------------------
FROM nginx:alpine

COPY --from=builder /app/public /usr/share/nginx/html/

EXPOSE 8080

RUN sed -i 's/listen       80;/listen       8080;/' \
    /etc/nginx/conf.d/default.conf

CMD ["nginx", "-g", "daemon off;"]

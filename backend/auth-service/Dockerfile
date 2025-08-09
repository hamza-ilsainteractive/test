FROM node:20-alpine
WORKDIR /app
RUN apk add --no-cache netcat-openbsd
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build
EXPOSE 3001
CMD sh -c 'until nc -z db 5432; do echo "Waiting for db..."; sleep 1; done; npm run migration:run && node dist/main.js'



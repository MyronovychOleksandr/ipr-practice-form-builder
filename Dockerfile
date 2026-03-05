FROM node:20-alpine AS builder
WORKDIR /app

COPY package*.json nx.json tsconfig*.json ./
RUN npm install

COPY apps apps
COPY libs libs

RUN npx nx build form-builder --prod

FROM nginx:stable-alpine
COPY --from=builder /app/apps/form-builder/dist /usr/share/nginx/html

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]

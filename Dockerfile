FROM node:22-alpine AS build

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY . .

ARG NEXT_PUBLIC_NORTE_IA_WHATSAPP
ARG NEXT_PUBLIC_NORTE_IA_EMAIL
ARG NEXT_PUBLIC_GA_MEASUREMENT_ID

RUN npm run build

FROM nginx:stable-alpine

COPY --from=build /app/out/ /usr/share/nginx/html/

EXPOSE 80

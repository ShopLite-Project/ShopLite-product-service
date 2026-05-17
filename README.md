# ShopLite Product Service

Simple product catalog microservice for the ShopLite demo platform.

## Endpoints

- `GET /health`
- `GET /products`
- `GET /products/:id`
- `POST /products`

## Local development

```bash
npm ci
npm run dev
```

## Docker

```bash
docker build -t shoplite-product-service:local .
docker run -p 3000:3000 shoplite-product-service:local
```

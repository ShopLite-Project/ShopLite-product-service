# ShopLite Product Service

Catalog microservice for the ShopLite demo platform.

This service owns product-facing catalog data:

- SKU
- product name and description
- category
- product status
- display price
- simple stock visibility label

It does not own actual stock quantity logic. That belongs later in `inventory-service`.

## Endpoints

- `GET /health`
- `GET /products`
- `GET /products/:id`
- `POST /products`
- `PATCH /products/:id`

## Current categories

- `perfumes`
- `crystals`
- `herbal_mixes`
- `hair_care`
- `consultation`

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

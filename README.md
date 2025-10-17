# Executando com Docker

## Pré-requisitos

Docker e Docker Compose instalados

## Subir os containers
```bash
docker-compose up -d --build
```

## Parar os containers
```bash
docker-compose down
```

## Parar e remover volumes (apaga o banco de dados)
```bash
docker-compose down -v
```

## Acessar os serviços

- Frontend: http://localhost:4200
- API: http://localhost:7000/api
- Swagger: http://localhost:7000/swagger

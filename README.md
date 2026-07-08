# API Library

Biblioteca Java com Spring Boot, JWT e PostgreSQL em Docker Compose.

## Como rodar

1. Subir o stack:

```bash
docker compose up --build
```

2. API disponível em `http://localhost:8080`

3. Registrar usuário:

```bash
curl -X POST http://localhost:8080/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","email":"admin@example.com","password":"password123"}'
```

4. Fazer login:

```bash
curl -X POST http://localhost:8080/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"password123"}'
```

O retorno traz `token`, que deve ser usado no cabeçalho `Authorization: Bearer <token>`.

## Endpoints

### Auth
- `POST /auth/register`
- `POST /auth/login`

### Books
- `GET /books`
- `POST /books`
- `GET /books/{id}`
- `PUT /books/{id}`
- `DELETE /books/{id}`

### Users
- `GET /users`
- `POST /users`
- `GET /users/{id}`
- `PUT /users/{id}`
- `DELETE /users/{id}`

### Loans
- `GET /loans`
- `GET /loans/user/{userId}`
- `POST /loans`
- `PUT /loans/{id}/return`

## Postman

A coleção Postman está disponível em `postman_collection.json`.

## Variáveis de ambiente

- `DB_HOST`
- `DB_PORT`
- `DB_NAME`
- `DB_USERNAME`
- `DB_PASSWORD`
- `JWT_SECRET`
- `JWT_EXPIRATION_MS`

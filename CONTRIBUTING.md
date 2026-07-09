# Library Management System

Uma aplicação completa de gerenciamento de biblioteca com autenticação JWT, CRUD de livros, usuários e empréstimos.

## Stack

- **Backend**: Java 21 + Spring Boot 3.3.5
- **Autenticação**: JWT (JJWT)
- **Banco de dados**: PostgreSQL 16
- **Frontend**: React 18 + Vite
- **Containerização**: Docker Compose

## Estrutura do projeto

```
api-library/
├── src/                      # Código-fonte do backend
│   ├── main/java/com/example/library/
│   │   ├── domain/           # Modelos JPA (User, Book, Loan)
│   │   ├── repository/       # Repositórios Spring Data JPA
│   │   ├── controller/       # Endpoints REST
│   │   ├── security/         # Autenticação JWT e configuração
│   │   └── LibraryApplication.java
│   └── test/
├── frontend/                 # Frontend React
│   ├── src/
│   │   ├── components/       # Componentes React (Auth, Books, Users, Loans)
│   │   ├── services/         # Cliente HTTP e integração com API
│   │   └── App.jsx
│   ├── Dockerfile
│   ├── vite.config.js
│   └── package.json
├── pom.xml                   # Maven POM
├── Dockerfile                # Build da API
├── docker-compose.yml        # Orquestração
├── .gitignore               # Git ignore
├── .dockerignore             # Docker ignore
├── .env.example              # Exemplo de variáveis
└── README.md
```

## Início rápido

### 1. Pré-requisitos

- Docker e Docker Compose (recomendado)
- Ou: Java 21+, Maven, Node.js 18+

### 2. Via Docker Compose (recomendado)

```bash
docker compose up --build
```

Após alguns minutos, acesse:
- **Frontend**: http://localhost:3000
- **API**: http://localhost:8080 (Swagger em breve)
- **Postgres**: localhost:5432

### 3. Desenvolvimento local

#### Backend
```bash
mvn clean package
java -jar target/api-library-1.0.0.jar
```

#### Frontend
```bash
cd frontend
npm install
npm run dev
```

## API Endpoints

### Autenticação
- `POST /auth/register` - Registrar novo usuário
- `POST /auth/login` - Login e obter JWT

### Livros
- `GET /books` - Listar todos
- `POST /books` - Criar (requer autenticação)
- `GET /books/{id}` - Buscar por ID
- `PUT /books/{id}` - Atualizar (requer autenticação)
- `DELETE /books/{id}` - Deletar (requer autenticação)

### Usuários
- `GET /users` - Listar (requer autenticação)
- `POST /users` - Criar (requer autenticação)
- `GET /users/{id}` - Buscar (requer autenticação)
- `PUT /users/{id}` - Atualizar (requer autenticação)
- `DELETE /users/{id}` - Deletar (requer autenticação)

### Empréstimos
- `GET /loans` - Listar (requer autenticação)
- `GET /loans/user/{userId}` - Listar por usuário
- `POST /loans` - Criar empréstimo (requer autenticação)
- `PUT /loans/{id}/return` - Devolver livro (requer autenticação)

## Testes

### Via Postman

Importe o arquivo `postman_collection.json` no Postman.

### Via cURL

```bash
# Registrar
curl -X POST http://localhost:8080/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","email":"admin@example.com","password":"password123"}'

# Login
curl -X POST http://localhost:8080/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"password123"}'

# Listar livros (com token)
curl -X GET http://localhost:8080/books \
  -H "Authorization: Bearer <SEU_TOKEN>"
```

## Variáveis de ambiente

Crie um arquivo `.env` baseado em `.env.example`:

```env
# Backend
DB_HOST=localhost
DB_PORT=5432
DB_NAME=librarydb
DB_USERNAME=library
DB_PASSWORD=library123
JWT_SECRET=seu-secret-super-seguro
JWT_EXPIRATION_MS=86400000

# Frontend (em frontend/.env)
VITE_API_URL=http://localhost:8080
```

## Arquitetura

### Backend (Spring Boot)
- **Segurança**: JWT com Spring Security
- **Persistência**: Spring Data JPA com Hibernate
- **API**: RESTful com Spring Web
- **Validação**: Jakarta Validation

### Frontend (React)
- **Build**: Vite para dev rápido
- **HTTP**: Axios com interceptor JWT
- **Componentes**: React Hooks com useState/useEffect

### Banco de dados
- **SGBD**: PostgreSQL
- **Tabelas**: users, books, loans, user_roles
- **Relacionamentos**: Empréstimos conectam usuários e livros

## Deploy

### Produção (Docker Compose)

Atualize as variáveis sensíveis em `.env`:

```bash
JWT_SECRET=seu-secret-gerado
DB_PASSWORD=sua-senha-segura
```

Então:

```bash
docker compose up -d
```

### Otimizações recomendadas

1. **Segurança**
   - Mudar JWT_SECRET
   - Usar HTTPS em produção
   - Validar CORS

2. **Performance**
   - Adicionar cache (Redis)
   - Implementar paginação
   - Adicionar índices no banco

3. **Monitoramento**
   - Logs centralizados
   - Métricas com Prometheus
   - Health checks

## Contribuindo

1. Fork o projeto
2. Crie uma branch (`git checkout -b feature/AmazingFeature`)
3. Commit mudanças (`git commit -m 'Add AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## Licença

Este projeto está sob a licença MIT.

## Suporte

Para dúvidas ou problemas, abra uma issue no GitHub.

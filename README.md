# Library Management System

Aplicação completa de gerenciamento de biblioteca com autenticação JWT, CRUD de livros, usuários e empréstimos.

**Stack**: Java 21 + Spring Boot | React 18 + Vite | PostgreSQL | Docker Compose

## 🚀 Início rápido

### Com Docker (recomendado)

```bash
docker compose up --build
```

Acesse:
- Frontend: http://localhost:3000
- API: http://localhost:8080
- Postgres: localhost:5432 (credenciais no docker-compose.yml)

### Desenvolvimento local

**Backend:**
```bash
mvn clean package
java -jar target/api-library-1.0.0.jar
```

**Frontend:**
```bash
cd frontend
npm install
npm run dev
```

## 📚 Estrutura

```
├── src/                    # Backend (Java/Spring Boot)
├── frontend/               # Frontend (React/Vite)
├── docker-compose.yml      # Orquestração
├── Dockerfile              # Build da API
├── pom.xml                 # Dependências Maven
└── postman_collection.json # Testes da API
```

## 🔑 Endpoints

### Auth
- `POST /auth/register` - Registrar
- `POST /auth/login` - Login

### Books, Users, Loans
- `GET /{resource}` - Listar
- `POST /{resource}` - Criar
- `GET /{resource}/{id}` - Buscar
- `PUT /{resource}/{id}` - Atualizar
- `DELETE /{resource}/{id}` - Deletar

Veja [CONTRIBUTING.md](CONTRIBUTING.md) para documentação completa.

## 📝 Testes

### Postman
Importe `postman_collection.json` no Postman.

### cURL
```bash
# Login
curl -X POST http://localhost:8080/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"password123"}'
```

## 🔐 Variáveis de ambiente

Copie `.env.example` para `.env` e configure suas credenciais.

## 📖 Mais informações

- [Documentação completa](CONTRIBUTING.md)
- Estrutura do projeto
- Deploy em produção
- Segurança e otimizações

## 📄 Licença

MIT License - veja [LICENSE](LICENSE) para detalhes.


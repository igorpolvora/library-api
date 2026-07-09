# Arquitetura do Sistema

## Visão Geral

Sistema de gerenciamento de biblioteca baseado em microsserviços simples com:
- Backend REST em Spring Boot
- Frontend SPA em React
- Banco de dados relacional PostgreSQL

```
┌─────────────────────────────────────────────────────┐
│                   Cliente (Browser)                   │
└────────────────────────┬────────────────────────────┘
                         │ HTTP(S)
        ┌────────────────▼────────────────┐
        │    React Frontend (Vite)        │
        │  Port: 3000 (dev) / 3000 (prod)│
        │  - Auth Component               │
        │  - Books Component              │
        │  - Users Component              │
        │  - Loans Component              │
        └────────────────┬────────────────┘
                         │ REST API
        ┌────────────────▼────────────────┐
        │  Spring Boot Backend            │
        │  Port: 8080                     │
        │  ┌──────────────────────────┐   │
        │  │  Controllers             │   │
        │  │ - AuthController         │   │
        │  │ - BookController         │   │
        │  │ - UserController         │   │
        │  │ - LoanController         │   │
        │  └──────────────┬───────────┘   │
        │  ┌──────────────▼───────────┐   │
        │  │  Security & JWT Filter   │   │
        │  │ - JwtAuthenticationFilter│   │
        │  │ - JwtService             │   │
        │  │ - SecurityConfig         │   │
        │  └──────────────┬───────────┘   │
        │  ┌──────────────▼───────────┐   │
        │  │  Service Layer (JPA)     │   │
        │  │ - BookRepository         │   │
        │  │ - UserRepository         │   │
        │  │ - LoanRepository         │   │
        │  └──────────────┬───────────┘   │
        └────────────────┬────────────────┘
                         │ JDBC
        ┌────────────────▼────────────────┐
        │   PostgreSQL 16 (Port: 5432)    │
        │  ┌──────────────────────────┐   │
        │  │  Tables                  │   │
        │  │ - users                  │   │
        │  │ - user_roles             │   │
        │  │ - books                  │   │
        │  │ - loans                  │   │
        │  └──────────────────────────┘   │
        └─────────────────────────────────┘
```

## Componentes

### Backend (Java/Spring Boot)

#### Domain Models
- **User**: Usuário com roles (ROLE_USER, ROLE_ADMIN)
- **Book**: Livro com flag de disponibilidade
- **Loan**: Empréstimo conectando User ↔ Book

#### Controllers
```
POST   /auth/register      → Registrar usuário
POST   /auth/login         → Login (retorna JWT)

GET    /books              → Listar livros
POST   /books              → Criar livro
GET    /books/{id}         → Buscar livro
PUT    /books/{id}         → Atualizar livro
DELETE /books/{id}         → Deletar livro

GET    /users              → Listar usuários
POST   /users              → Criar usuário
GET    /users/{id}         → Buscar usuário
PUT    /users/{id}         → Atualizar usuário
DELETE /users/{id}         → Deletar usuário

GET    /loans              → Listar empréstimos
POST   /loans              → Criar empréstimo
PUT    /loans/{id}/return  → Devolver livro
```

#### Segurança
- **JWT**: Token com expiração (padrão: 24h)
- **BCrypt**: Hash de senhas
- **SecurityConfig**: Configuração de segurança
- **JwtAuthenticationFilter**: Filter para validar JWT

### Frontend (React/Vite)

#### Estrutura de componentes
```
App.jsx
├── Auth.jsx              # Login/Registro
├── Books.jsx             # CRUD Livros
├── Users.jsx             # CRUD Usuários
└── Loans.jsx             # CRUD Empréstimos
```

#### Services
- **api.js**: Cliente Axios com interceptor JWT

#### Fluxo de autenticação
1. Usuário registra/faz login
2. Token JWT armazenado em localStorage
3. Axios interceptor adiciona token em cada request
4. Token validado pelo backend
5. Logout limpa localStorage e token

### Banco de Dados (PostgreSQL)

#### Esquema
```sql
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  username VARCHAR(255) UNIQUE NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL
);

CREATE TABLE user_roles (
  user_id INTEGER REFERENCES users(id),
  role VARCHAR(50)
);

CREATE TABLE books (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  author VARCHAR(255) NOT NULL,
  year INTEGER,
  available BOOLEAN DEFAULT true
);

CREATE TABLE loans (
  id SERIAL PRIMARY KEY,
  book_id INTEGER REFERENCES books(id),
  user_id INTEGER REFERENCES users(id),
  loan_date DATE NOT NULL,
  due_date DATE NOT NULL,
  return_date DATE
);
```

## Fluxos principais

### 1. Autenticação
```
User → Register/Login
    ↓
AuthController valida
    ↓
JWT gerado/validado
    ↓
Token retornado ao cliente
    ↓
Cliente armazena em localStorage
```

### 2. CRUD de Livros
```
Cliente → GET /books
    ↓
JwtAuthenticationFilter valida JWT
    ↓
BookController processa request
    ↓
BookRepository acessa BD
    ↓
Retorna lista de livros
```

### 3. Empréstimo de livro
```
Cliente → POST /loans {bookId, userId}
    ↓
LoanController valida
    ↓
Verifica se livro está disponível
    ↓
Cria registro de Loan
    ↓
Marca livro como não-disponível
    ↓
Retorna confirmação
```

### 4. Devolução de livro
```
Cliente → PUT /loans/{id}/return
    ↓
LoanController atualiza
    ↓
Define returnDate = hoje
    ↓
Marca livro como disponível
    ↓
Retorna confirmação
```

## Camadas de segurança

1. **Autenticação (JWT)**
   - Token validado em cada request
   - Secret configurável

2. **Autorização**
   - Roles (ROLE_USER, ROLE_ADMIN)
   - Endpoints protegidos por autenticação

3. **Validação**
   - Jakarta Validation (@NotNull, @Email, etc)
   - Validação em Controllers

4. **Banco de dados**
   - SQL injection protegido (JPA)
   - Senhas com BCrypt

## Performance e escalabilidade

### Atual
- Single instance backend
- PostgreSQL local
- Sem cache

### Recomendações futuras
1. **Cache**: Redis para sessões/dados frequentes
2. **Load Balancer**: Nginx para múltiplas instâncias
3. **CDN**: CloudFront para assets estáticos
4. **Database**: Read replicas para leitura
5. **Search**: Elasticsearch para buscas
6. **Observability**: Prometheus + Grafana

## Deployment

### Desenvolvimento
```bash
docker compose up
```

### Produção (recomendado)
```bash
# Build da imagem
docker build -t library-api:latest .

# Push para registry
docker push seu-registry/library-api:latest

# Deploy com Kubernetes ou similar
kubectl apply -f k8s-manifests/
```

### Alternativa: Cloud
- AWS ECS/Fargate + RDS
- Google Cloud Run + Cloud SQL
- Azure Container Instances + Azure Database for PostgreSQL

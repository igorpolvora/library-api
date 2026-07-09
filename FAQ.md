# FAQ - Troubleshooting

## 🐛 Problemas comuns e soluções

### Docker

#### Porta já em uso
```bash
# Erro: bind: address already in use

# Solução: Listar processos usando a porta
lsof -i :3000    # Frontend
lsof -i :8080    # API
lsof -i :5432    # PostgreSQL

# Matar processo
kill -9 <PID>

# Ou usar porta diferente no docker-compose.yml
```

#### Container não inicia
```bash
# Ver logs
docker compose logs api
docker compose logs frontend
docker compose logs postgres

# Rebuild
docker compose down --volumes
docker compose up --build
```

#### Conexão recusada com database
```bash
# Esperar o postgres ficar pronto
docker compose up postgres
# Esperar ~10 segundos

# Depois subir a API
docker compose up api
```

---

### Backend (Java/Spring Boot)

#### Maven build falha
```bash
# Limpar cache local
mvn clean

# Atualizar dependências
mvn dependency:resolve

# Rebuild
mvn clean package
```

#### Porta 8080 já em uso
```bash
# Usar port diferente
SERVER_PORT=9090 java -jar target/api-library-1.0.0.jar
```

#### Database connection refused
```
Verificar:
1. Postgres está rodando? (docker ps)
2. Host correto? (DB_HOST=postgres para Docker, localhost para local)
3. Credenciais? (DB_USERNAME, DB_PASSWORD)
4. Port? (DB_PORT=5432)
```

#### Erro de migração/schema
```bash
# PostgreSQL pode levar tempo para iniciar
# Aguarde alguns segundos após docker compose up
docker compose logs postgres | grep "database system is ready"

# Restart a API após confirmar que postgres está pronto
docker compose restart api
```

---

### Frontend (React)

#### npm install falha
```bash
# Limpar cache
npm cache clean --force

# Remover lock file
rm package-lock.json

# Reinstalar
npm install
```

#### Port 3000 em uso
```bash
# Usar port diferente no vite.config.js
# ou via linha de comando
npm run dev -- --port 3001
```

#### API retorna CORS error
```
Frontend: http://localhost:3000
API: http://localhost:8080

Solução:
1. Verificar se API está rodando
2. Verificar VITE_API_URL em .env
3. Verificar CORS no backend (SecurityConfig)
```

#### Token JWT expirado
```
Erro: 401 Unauthorized

Solução:
1. Fazer logout (limpar localStorage)
2. Fazer login novamente
3. Verificar JWT_EXPIRATION_MS

Aumentar duração (em ms):
JWT_EXPIRATION_MS=604800000  # 7 dias
```

---

### Geral

#### Dados não aparecem
```
Checklist:
1. Fazer login com credenciais corretas
2. Token JWT válido (verificar localStorage no DevTools)
3. API respondendo (curl http://localhost:8080/books)
4. Database tem dados (psql librarydb)
5. Verificar logs (docker compose logs)
```

#### Criar livro falha com 400
```
Erro: Bad Request

Verificar:
1. Todos os campos preenchidos?
2. Email formato válido?
3. Ano é número?
4. Token JWT válido?

Exemplo curl:
curl -X POST http://localhost:8080/books \
  -H "Authorization: Bearer <TOKEN>" \
  -H "Content-Type: application/json" \
  -d '{"title":"Livro","author":"Autor","year":2024}'
```

#### Erro 500 no servidor
```
Solução:
1. Ver logs: docker compose logs api
2. Verificar credenciais do DB
3. Verificar espaço em disco
4. Reiniciar serviço: docker compose restart api
```

---

## 🔍 Debug

### Ver logs em tempo real
```bash
docker compose logs -f api
docker compose logs -f frontend
docker compose logs -f postgres
```

### Acessar shell do container
```bash
# Java
docker exec -it library-api /bin/sh

# Node
docker exec -it library-frontend /bin/sh

# PostgreSQL
docker exec -it library-postgres psql -U library -d librarydb
```

### Testar API com curl
```bash
# Health check
curl http://localhost:8080

# Login
curl -X POST http://localhost:8080/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"password123"}'

# Listar livros (sem autenticação - público)
curl http://localhost:8080/books

# Listar livros (com autenticação)
curl -H "Authorization: Bearer <TOKEN>" http://localhost:8080/books
```

### PostgreSQL queries
```bash
# Entrar no psql
docker exec -it library-postgres psql -U library -d librarydb

# Dentro do psql:
\dt                    # Listar tabelas
SELECT * FROM users;   # Ver usuários
SELECT * FROM books;   # Ver livros
SELECT * FROM loans;   # Ver empréstimos
```

---

## 📚 Recursos úteis

### Documentação
- [Spring Boot](https://spring.io/projects/spring-boot)
- [React](https://react.dev)
- [PostgreSQL](https://www.postgresql.org/docs/)
- [Docker Compose](https://docs.docker.com/compose/)

### Ferramentas recomendadas
- **Postman** ou **Insomnia**: Testar API
- **DBeaver**: Gerenciar database
- **VS Code**: Desenvolvimento

### Comandos úteis
```bash
# Rebuild sem cache
docker compose build --no-cache

# Limpar tudo
docker compose down -v

# Ver uso de recursos
docker stats

# Salvar logs
docker compose logs > debug.log
```

---

## ❌ Erros conhecidos e soluções

| Erro | Causa | Solução |
|------|-------|---------|
| `Connection refused` | Serviço não rodando | `docker compose up` |
| `CORS error` | Frontend/API diferentes | Verificar VITE_API_URL |
| `401 Unauthorized` | JWT inválido/expirado | Fazer login novamente |
| `400 Bad Request` | Dados inválidos | Verificar formato dos dados |
| `500 Internal Error` | Erro no servidor | Ver logs |
| `Port already in use` | Porta ocupada | Usar porta diferente |
| `Cannot find module` | Dependência não instalada | `npm install` ou `mvn install` |

---

## 📞 Suporte

Se não encontrar a solução aqui:

1. Verifique os logs: `docker compose logs`
2. Abra uma issue no GitHub
3. Descreva:
   - O que você tentou fazer
   - O erro exato
   - Passos para reproduzir
   - Logs relevantes

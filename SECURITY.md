# Segurança

## Relatando vulnerabilidades

Se você encontrar uma vulnerabilidade de segurança, **não** abra uma issue pública.

Em vez disso, envie um email para seu repositório com detalhes:
- Descrição da vulnerabilidade
- Passos para reproduzir
- Impacto potencial
- Sugestão de correção (se houver)

## Práticas de segurança no projeto

### JWT
- ✅ Token com expiração configurável
- ✅ Secret armazenado em variáveis de ambiente
- ⚠️ **IMPORTANTE**: Não compartilhe o JWT_SECRET em produção

### Autenticação
- ✅ Senhas com hash BCrypt
- ✅ Validação de credenciais
- ✅ Roles e permissões (ROLE_USER, etc)

### CORS
- Configure CORS apropriadamente para produção
- Exemplo: `http://localhost:3000` → `https://seu-dominio.com`

### Banco de dados
- ✅ SQL injection protegido (JPA)
- ✅ Senhas do BD em variáveis de ambiente
- ⚠️ **Backup regular necessário**

## Recomendações para produção

1. **Segurança**
   ```bash
   # Gere um JWT_SECRET forte
   openssl rand -base64 32
   ```

2. **HTTPS/TLS**
   - Use certificados válidos
   - Configure redirecionamento HTTP → HTTPS

3. **Environment Variables**
   - Nunca commite `.env` com valores sensíveis
   - Use gerenciadores de secrets (Vault, AWS Secrets Manager)

4. **API Security**
   - Rate limiting
   - Input validation
   - CORS restritivo
   - Security headers (CSP, X-Frame-Options, etc)

5. **Dependencies**
   - Mantenha Maven e npm atualizado
   - Execute `mvn dependency-check` regularmente
   - Execute `npm audit` no frontend

6. **Logs**
   - Não registre senhas ou tokens
   - Centralize logs (ELK, CloudWatch, etc)

## Checklist de segurança antes do deploy

- [ ] JWT_SECRET alterado para um valor seguro
- [ ] DB_PASSWORD alterado
- [ ] CORS configurado para domínios válidos
- [ ] HTTPS/TLS habilitado
- [ ] Backups do banco de dados configurados
- [ ] Logs centralizados
- [ ] Dependências atualizadas
- [ ] Testes de segurança executados

## Contato

Para questões de segurança, entre em contato via repositório.

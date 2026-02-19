# 🚀 Guia de Deploy - Agenda Cultural Recife

Este guia cobre diferentes opções de deploy para produção.

---

## 📋 Índice

1. [Deploy com Docker](#deploy-com-docker)
2. [Deploy no Render (Backend)](#deploy-no-render-backend)
3. [Deploy no Vercel (Frontend)](#deploy-no-vercel-frontend)
4. [Deploy Completo (Railway)](#deploy-completo-railway)
5. [Variáveis de Ambiente](#variáveis-de-ambiente)
6. [Checklist Pré-Deploy](#checklist-pré-deploy)

---

## 1. Deploy com Docker

### Pré-requisitos
- Docker instalado
- Docker Compose instalado

### Passos

```bash
# 1. Clonar o repositório
git clone <seu-repositorio>
cd agenda-cultural-recife

# 2. Criar arquivo .env na raiz
cat > .env << EOF
JWT_SECRET=$(openssl rand -base64 32)
GROQ_API_KEY=sua_chave_groq_aqui
EOF

# 3. Subir todos os serviços
docker-compose up -d

# 4. Ver logs
docker-compose logs -f

# 5. Executar migrations
docker-compose exec backend npx prisma migrate deploy

# 6. Acessar aplicação
# Frontend: http://localhost:5173
# Backend: http://localhost:3001
# Postgres: localhost:5432
# Redis: localhost:6379
```

### Comandos Úteis

```bash
# Parar serviços
docker-compose down

# Parar e remover volumes (CUIDADO: apaga dados)
docker-compose down -v

# Rebuild de imagens
docker-compose build

# Ver status
docker-compose ps

# Entrar no container do backend
docker-compose exec backend sh

# Executar Prisma Studio
docker-compose exec backend npx prisma studio
```

---

## 2. Deploy no Render (Backend)

### Pré-requisitos
- Conta no [Render](https://render.com)
- Código no GitHub

### Passos

#### 2.1 PostgreSQL no Render

1. Dashboard → **New +** → **PostgreSQL**
2. Configurar:
   - **Name**: agenda-cultural-db
   - **Database**: agenda_cultural
   - **User**: postgres
   - **Region**: Ohio (US East)
   - **Plan**: Free
3. Criar → Copiar **Internal Database URL**

#### 2.2 Redis no Render

1. Dashboard → **New +** → **Redis**
2. Configurar:
   - **Name**: agenda-cultural-redis
   - **Region**: Ohio (US East)
   - **Plan**: Free
3. Criar → Copiar **Internal Redis URL**

#### 2.3 Backend no Render

1. Dashboard → **New +** → **Web Service**
2. Conectar seu repositório GitHub
3. Configurar:
   - **Name**: agenda-cultural-api
   - **Region**: Ohio (US East)
   - **Branch**: main
   - **Root Directory**: backend
   - **Runtime**: Node
   - **Build Command**: `npm install && npx prisma generate && npm run build`
   - **Start Command**: `npx prisma migrate deploy && npm start`

4. **Environment Variables**:
   ```
   NODE_ENV=production
   PORT=3001
   DATABASE_URL=[Cole a Internal Database URL aqui]
   REDIS_URL=[Cole a Internal Redis URL aqui]
   JWT_SECRET=[Gere com: openssl rand -base64 32]
   GROQ_API_KEY=[Sua chave Groq]
   FRONTEND_URL=https://seu-app.vercel.app
   ENABLE_JOBS=true
   ```

5. Deploy → Aguardar build
6. Copiar URL do serviço (ex: `https://agenda-cultural-api.onrender.com`)

---

## 3. Deploy no Vercel (Frontend)

### Pré-requisitos
- Conta no [Vercel](https://vercel.com)
- Código no GitHub

### Passos

1. Dashboard → **Add New** → **Project**
2. Importar repositório GitHub
3. Configurar:
   - **Framework Preset**: Vite
   - **Root Directory**: frontend
   - **Build Command**: `npm run build`
   - **Output Directory**: dist

4. **Environment Variables**:
   ```
   VITE_API_URL=https://agenda-cultural-api.onrender.com/api
   ```

5. Deploy → Aguardar build
6. App estará disponível em `https://seu-app.vercel.app`

---

## 4. Deploy Completo (Railway)

Railway permite deploy de backend + banco em um só lugar.

### Pré-requisitos
- Conta no [Railway](https://railway.app)
- Código no GitHub

### Passos

1. New Project → **Deploy from GitHub repo**
2. Selecionar seu repositório
3. Add **PostgreSQL** service
4. Add **Redis** service
5. Configurar backend service:
   - Root directory: `/backend`
   - Start command: `npx prisma migrate deploy && npm start`

6. **Environment Variables** (Railway auto-configura ${{...}}):
   ```
   NODE_ENV=production
   DATABASE_URL=${{Postgres.DATABASE_URL}}
   REDIS_URL=${{Redis.REDIS_URL}}
   JWT_SECRET=[Gere no Railway ou localmente]
   GROQ_API_KEY=[Sua chave]
   FRONTEND_URL=https://seu-app.vercel.app
   ```

7. Deploy frontend no Vercel apontando para Railway backend

---

## 5. Variáveis de Ambiente

### Backend (.env)

```bash
# Ambiente
NODE_ENV=production
PORT=3001

# Database
DATABASE_URL=postgresql://user:pass@host:5432/db?schema=public

# Redis
REDIS_URL=redis://host:6379

# JWT
JWT_SECRET=seu_secret_super_seguro_aqui
JWT_EXPIRES_IN=7d

# Groq AI
GROQ_API_KEY=sua_chave_groq

# Frontend
FRONTEND_URL=https://seu-frontend.com

# Jobs
ENABLE_JOBS=true
LOG_LEVEL=info
```

### Frontend (.env)

```bash
VITE_API_URL=https://sua-api.com/api
```

---

## 6. Checklist Pré-Deploy

### Segurança

- [ ] JWT_SECRET forte e único (min 32 caracteres)
- [ ] Variáveis de ambiente configuradas (sem valores hardcoded)
- [ ] CORS configurado corretamente (apenas domínio do frontend)
- [ ] Rate limiting implementado
- [ ] Senhas hasheadas com bcrypt
- [ ] Validação de inputs (Zod)
- [ ] Headers de segurança (Helmet.js)

### Performance

- [ ] Índices do banco otimizados
- [ ] Redis configurado para cache
- [ ] Compression ativado (gzip)
- [ ] Assets estáticos com CDN
- [ ] Lazy loading de componentes

### Monitoramento

- [ ] Logs estruturados
- [ ] Error tracking (Sentry)
- [ ] Uptime monitoring (UptimeRobot)
- [ ] Analytics configurado

### Backup

- [ ] Backup automático do PostgreSQL
- [ ] Estratégia de restore testada
- [ ] Exports periódicos de dados

### Testes

- [ ] Testes unitários passando
- [ ] Testes de integração passando
- [ ] CI/CD configurado
- [ ] Health check endpoint testado

---

## 🔄 CI/CD com GitHub Actions

Criar `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '20'
      - run: cd backend && npm ci && npm test

  deploy-backend:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      # Deploy automático para Render via webhook
      - run: curl ${{ secrets.RENDER_DEPLOY_HOOK }}

  deploy-frontend:
    needs: test
    runs-on: ubuntu-latest
    steps:
      # Vercel já faz deploy automático via GitHub integration
      - run: echo "Frontend deployed via Vercel"
```

---

## 📊 Monitoramento em Produção

### Render Dashboard
- CPU, Memória, Requisições
- Logs em tempo real

### Sentry (Erros)
```bash
# Instalar Sentry
npm install @sentry/node

# Configurar em server.ts
import * as Sentry from '@sentry/node';

Sentry.init({
  dsn: process.env.SENTRY_DSN,
  environment: process.env.NODE_ENV,
});
```

### UptimeRobot (Uptime)
- Configurar monitor para `/health` endpoint
- Alertas via email/SMS

---

## 🆘 Troubleshooting

### Backend não inicia
```bash
# Ver logs no Render
# Verificar variáveis de ambiente
# Checar se migrations rodaram
```

### Erro de conexão com banco
```bash
# Verificar DATABASE_URL
# Testar conexão: npx prisma db pull
# Ver se PostGIS está habilitado
```

### Frontend não conecta à API
```bash
# Verificar VITE_API_URL
# Checar CORS no backend
# Ver network tab do navegador
```

---

## 📚 Recursos Adicionais

- [Render Docs](https://render.com/docs)
- [Vercel Docs](https://vercel.com/docs)
- [Railway Docs](https://docs.railway.app)
- [Prisma Deploy](https://www.prisma.io/docs/guides/deployment)

---

**Dúvidas?** Abra uma issue no GitHub! 🙋‍♂️

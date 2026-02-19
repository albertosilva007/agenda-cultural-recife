# 🚀 Quick Start Guide

## Setup Rápido em 5 Minutos

### 1️⃣ Pré-requisitos

```bash
# Verificar versões instaladas
node --version  # deve ser 20+
psql --version  # deve ser 15+
redis-cli --version  # deve ser 7+
```

### 2️⃣ Configurar PostgreSQL

```bash
# Conectar ao PostgreSQL
psql -U postgres

# Criar banco de dados
CREATE DATABASE agenda_cultural;

# Conectar ao banco
\c agenda_cultural

# Habilitar PostGIS
CREATE EXTENSION postgis;

# Sair
\q
```

### 3️⃣ Obter API Key do Groq

1. Acesse: https://console.groq.com
2. Faça cadastro gratuito
3. Navegue para "API Keys"
4. Clique em "Create API Key"
5. Copie a chave gerada

### 4️⃣ Configurar Backend

```bash
cd backend

# Instalar dependências
npm install

# Configurar .env
cp .env.example .env

# Editar .env com seu editor favorito
nano .env
```

Preencha no `.env`:
```env
DATABASE_URL="postgresql://postgres:sua_senha@localhost:5432/agenda_cultural?schema=public"
REDIS_URL="redis://localhost:6379"
GROQ_API_KEY="sua_chave_groq_aqui"
JWT_SECRET="mude_isso_em_producao_xyz123"
```

```bash
# Rodar migrations
npx prisma migrate dev --name init

# Gerar Prisma Client
npx prisma generate

# Iniciar backend
npm run dev
```

✅ Backend rodando em `http://localhost:3001`

### 5️⃣ Configurar Frontend

**Novo terminal:**

```bash
cd frontend

# Instalar dependências
npm install

# Criar .env
echo "VITE_API_URL=http://localhost:3001/api" > .env

# Iniciar frontend
npm run dev
```

✅ Frontend rodando em `http://localhost:5173`

---

## 🧪 Testar a Aplicação

### 1. Verificar Health Check

```bash
curl http://localhost:3001/health
```

Deve retornar:
```json
{
  "status": "ok",
  "message": "API Agenda Cultural Recife está rodando!",
  "timestamp": "2026-02-12T..."
}
```

### 2. Criar Evento de Teste

```bash
curl -X POST http://localhost:3001/api/eventos \
  -H "Content-Type: application/json" \
  -d '{
    "nome": "Show de Frevo no Marco Zero",
    "descricao": "Grande apresentação de frevo com orquestras locais",
    "dataInicio": "2026-02-20T18:00:00Z",
    "localNome": "Marco Zero",
    "localEndereco": "Praça Rio Branco",
    "localBairro": "Recife Antigo",
    "localCidade": "Recife",
    "latitude": -8.0631,
    "longitude": -34.8711,
    "tipo": "CULTURA_POPULAR",
    "ehGratuito": true,
    "ehPeriferia": false,
    "fonte": "MANUAL"
  }'
```

### 3. Listar Eventos

```bash
curl http://localhost:3001/api/eventos
```

### 4. Abrir Frontend

Abra o navegador em: `http://localhost:5173`

Você deve ver o evento criado na listagem! 🎉

---

## 🤖 Testar Extração com IA

Crie um arquivo `backend/test-ai.js`:

```javascript
import { extrairEventoComIA } from './src/services/ai.service.js';

const textoPost = `
🎭 ESPETÁCULO: O Auto da Compadecida
📅 Sexta, 21/02 às 20h
📍 Teatro de Santa Isabel - Recife Antigo  
💰 Ingressos: R$ 40 (inteira) / R$ 20 (meia)
🎟️ Link: eventim.com.br/auto-compadecida
`;

const evento = await extrairEventoComIA(textoPost);
console.log('Evento extraído:', JSON.stringify(evento, null, 2));
```

Execute:
```bash
cd backend
node --loader tsx test-ai.js
```

---

## 📊 Visualizar Banco de Dados

```bash
cd backend
npx prisma studio
```

Interface visual em: `http://localhost:5555`

---

## 🐛 Solução de Problemas

### PostgreSQL não conecta
```bash
# Verificar se está rodando
sudo systemctl status postgresql

# Iniciar
sudo systemctl start postgresql
```

### Redis não conecta
```bash
# Verificar se está rodando
redis-cli ping

# Deve retornar: PONG

# Se não estiver rodando
sudo systemctl start redis
```

### Erro no Prisma
```bash
cd backend
npx prisma generate
npx prisma migrate reset
```

### Porta em uso
```bash
# Encontrar processo usando a porta
lsof -i :3001

# Matar processo
kill -9 PID
```

---

## 📚 Próximos Passos

1. ✅ Aplicação rodando localmente
2. 📝 Ler a documentação completa no `README.md`
3. 🎨 Personalizar o frontend (cores, logo)
4. 🤖 Testar mais cenários de extração com IA
5. 🗺️ Implementar mapa interativo
6. 📱 Criar versão mobile

---

## 💡 Dicas

- Use `npx prisma studio` para visualizar dados
- Logs do backend aparecem no terminal
- Hot reload está ativo (frontend e backend)
- Consulte `README.md` para documentação completa da API

---

**Dúvidas?** Consulte o README.md principal! 📖

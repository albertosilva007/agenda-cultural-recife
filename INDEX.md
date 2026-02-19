# 📚 Índice de Navegação - Agenda Cultural Recife

**Guia completo de todos os arquivos do projeto**

---

## 🚀 Comece Aqui

### Documentação Essencial (LEIA PRIMEIRO)

1. **[README.md](README.md)** ⭐ - Visão geral completa do projeto
2. **[QUICKSTART.md](QUICKSTART.md)** ⚡ - Setup em 5 minutos
3. **[RESUMO-EXECUTIVO.md](RESUMO-EXECUTIVO.md)** 📊 - Resumo de tudo que foi criado

### Documentação Complementar

4. **[DEPLOY.md](DEPLOY.md)** 🌐 - Guia completo de deploy
5. **[API.md](API.md)** 📡 - Documentação da API REST
6. **[CONTRIBUTING.md](CONTRIBUTING.md)** 🤝 - Como contribuir
7. **[CHANGELOG.md](CHANGELOG.md)** 📝 - Histórico de versões
8. **[LICENSE](LICENSE)** ⚖️ - Licença MIT

---

## 🗂️ Estrutura do Projeto

### 📦 Raiz do Projeto

```
agenda-cultural-recife/
├── README.md                    # Documentação principal
├── QUICKSTART.md                # Guia início rápido
├── DEPLOY.md                    # Guia de deploy
├── CONTRIBUTING.md              # Guia de contribuição
├── API.md                       # Documentação da API
├── CHANGELOG.md                 # Histórico de versões
├── RESUMO-EXECUTIVO.md          # Resumo executivo
├── LICENSE                      # Licença MIT
├── .gitignore                   # Git ignore
├── docker-compose.yml           # Docker Compose
└── INDEX.md                     # Este arquivo
```

---

## 🖥️ Backend (Node.js + TypeScript)

### 📁 Estrutura Backend

```
backend/
├── src/
│   ├── controllers/             # Lógica de endpoints
│   │   ├── eventos.controller.ts
│   │   └── auth.controller.ts
│   ├── routes/                  # Definição de rotas
│   │   ├── eventos.routes.ts
│   │   └── auth.routes.ts
│   ├── services/                # Lógica de negócio
│   │   ├── ai.service.ts
│   │   └── instagram.scraper.ts
│   ├── middlewares/             # Middlewares Express
│   │   └── auth.middleware.ts
│   ├── utils/                   # Funções auxiliares
│   │   └── geo.utils.ts
│   ├── jobs/                    # Jobs agendados
│   │   └── scheduler.ts
│   ├── __tests__/               # Testes
│   │   └── geo.utils.test.ts
│   └── server.ts                # Entry point
├── prisma/
│   ├── schema.prisma            # Schema do banco
│   └── seed.ts                  # Dados iniciais
├── Dockerfile                   # Docker produção
├── jest.config.ts               # Config Jest
├── package.json                 # Dependências
├── tsconfig.json                # Config TypeScript
└── .env.example                 # Template env vars
```

### 🔍 Arquivos Importantes Backend

#### Controllers
- **[eventos.controller.ts](backend/src/controllers/eventos.controller.ts)**
  - `listarEventos()` - GET /api/eventos
  - `eventosProximos()` - GET /api/eventos/proximos
  - `eventosRecomendados()` - GET /api/eventos/recomendados
  - `buscarEventoPorId()` - GET /api/eventos/:id
  - `criarEvento()` - POST /api/eventos
  - `atualizarEvento()` - PUT /api/eventos/:id
  - `deletarEvento()` - DELETE /api/eventos/:id

- **[auth.controller.ts](backend/src/controllers/auth.controller.ts)**
  - `registrar()` - POST /api/auth/register
  - `login()` - POST /api/auth/login
  - `obterUsuarioAtual()` - GET /api/auth/me
  - `atualizarPerfil()` - PUT /api/auth/profile
  - `alterarSenha()` - POST /api/auth/change-password

#### Services
- **[ai.service.ts](backend/src/services/ai.service.ts)**
  - Integração com Groq AI (Llama 3.3)
  - Extração de eventos de texto
  - Processamento em lote
  - Detecção de duplicatas

- **[instagram.scraper.ts](backend/src/services/instagram.scraper.ts)**
  - Scraper de Instagram
  - Geocoding de endereços
  - Geração de Schema.org/Event

#### Utils
- **[geo.utils.ts](backend/src/utils/geo.utils.ts)**
  - `calcularDistancia()` - Haversine
  - `calcularScoreRecomendacao()` - Algoritmo
  - `determinarZonaRecife()` - Geografia
  - `ehAreaPeriferica()` - Classificação

#### Jobs
- **[scheduler.ts](backend/src/jobs/scheduler.ts)**
  - Jobs agendados (cron)
  - Scrapers automáticos
  - Limpeza de dados
  - Métricas

#### Prisma
- **[schema.prisma](backend/prisma/schema.prisma)**
  - Modelos: User, Evento, ScrapingLog
  - Enums: TipoEvento, FonteEvento
  - Índices e relações

- **[seed.ts](backend/prisma/seed.ts)**
  - 8 eventos de exemplo
  - 1 usuário teste
  - Dados do Recife

#### Configuração
- **[package.json](backend/package.json)** - Dependências
- **[tsconfig.json](backend/tsconfig.json)** - TypeScript
- **[jest.config.ts](backend/jest.config.ts)** - Testes
- **[Dockerfile](backend/Dockerfile)** - Docker

---

## 🌐 Frontend (React + Vite + TypeScript)

### 📁 Estrutura Frontend

```
frontend/
├── src/
│   ├── components/              # Componentes React
│   │   └── Layout.tsx
│   ├── pages/                   # Páginas
│   │   ├── Home.tsx
│   │   ├── EventoDetalhes.tsx
│   │   ├── Mapa.tsx
│   │   ├── Sobre.tsx
│   │   ├── Login.tsx
│   │   └── Register.tsx
│   ├── services/                # API
│   │   └── api.ts
│   ├── store/                   # Estado global
│   │   └── authStore.ts
│   ├── types/                   # TypeScript
│   │   └── evento.ts
│   ├── App.tsx                  # App principal
│   ├── main.tsx                 # Entry point
│   └── index.css                # Tailwind CSS
├── Dockerfile                   # Docker produção
├── Dockerfile.dev               # Docker dev
├── nginx.conf                   # Nginx
├── package.json                 # Dependências
├── vite.config.ts               # Vite
├── tailwind.config.js           # Tailwind
├── tsconfig.json                # TypeScript
└── index.html                   # HTML base
```

### 🔍 Arquivos Importantes Frontend

#### Páginas
- **[Home.tsx](frontend/src/pages/Home.tsx)**
  - Lista de eventos
  - Filtros avançados
  - Cards de eventos

- **[EventoDetalhes.tsx](frontend/src/pages/EventoDetalhes.tsx)**
  - Detalhes completos
  - Compartilhamento
  - Informações do local

- **[Mapa.tsx](frontend/src/pages/Mapa.tsx)**
  - Mapa interativo Leaflet
  - Marcadores customizados
  - Popups com info
  - Filtros integrados

- **[Sobre.tsx](frontend/src/pages/Sobre.tsx)**
  - Sobre o projeto
  - Missão e visão
  - Stack tecnológica

- **[Login.tsx](frontend/src/pages/Login.tsx)**
  - Formulário de login
  - Validação
  - Redirecionamento

- **[Register.tsx](frontend/src/pages/Register.tsx)**
  - Formulário de registro
  - Validação de senha
  - Criação de conta

#### Componentes
- **[Layout.tsx](frontend/src/components/Layout.tsx)**
  - Header
  - Navegação
  - Footer
  - Outlet (React Router)

#### Services
- **[api.ts](frontend/src/services/api.ts)**
  - Cliente Axios
  - Métodos da API
  - Interceptors

#### Store
- **[authStore.ts](frontend/src/store/authStore.ts)**
  - Zustand store
  - Login/Logout
  - Persist de token

#### Types
- **[evento.ts](frontend/src/types/evento.ts)**
  - Interface Evento
  - Enums
  - Tipos auxiliares

#### Configuração
- **[package.json](frontend/package.json)** - Dependências
- **[vite.config.ts](frontend/vite.config.ts)** - Vite
- **[tailwind.config.js](frontend/tailwind.config.js)** - Tailwind
- **[nginx.conf](frontend/nginx.conf)** - Nginx produção

---

## 🐳 Docker

### Arquivos Docker

- **[docker-compose.yml](docker-compose.yml)** - Orquestração
  - PostgreSQL + PostGIS
  - Redis
  - Backend
  - Frontend

- **[backend/Dockerfile](backend/Dockerfile)** - Backend produção
- **[frontend/Dockerfile](frontend/Dockerfile)** - Frontend produção
- **[frontend/Dockerfile.dev](frontend/Dockerfile.dev)** - Frontend dev

---

## 📖 Como Usar Este Índice

### Para Setup Inicial
1. Leia: [QUICKSTART.md](QUICKSTART.md)
2. Configure: [.env.example](backend/.env.example)
3. Execute: `docker-compose up -d`

### Para Desenvolvimento
1. Backend: [backend/src/](backend/src/)
2. Frontend: [frontend/src/](frontend/src/)
3. Testes: [backend/src/__tests__/](backend/src/__tests__/)

### Para Deploy
1. Leia: [DEPLOY.md](DEPLOY.md)
2. Use: [docker-compose.yml](docker-compose.yml)
3. Configure: Variables de ambiente

### Para Contribuir
1. Leia: [CONTRIBUTING.md](CONTRIBUTING.md)
2. Siga: Padrões de código
3. Teste: `npm test`

### Para Integração
1. Consulte: [API.md](API.md)
2. Use: Endpoints documentados
3. Autentique: JWT tokens

---

## 🎯 Atalhos Rápidos

### Preciso...

**...configurar o projeto localmente?**
→ [QUICKSTART.md](QUICKSTART.md)

**...fazer deploy em produção?**
→ [DEPLOY.md](DEPLOY.md)

**...integrar com a API?**
→ [API.md](API.md)

**...contribuir com código?**
→ [CONTRIBUTING.md](CONTRIBUTING.md)

**...entender a arquitetura?**
→ [README.md](README.md) - Seção Arquitetura

**...ver o que mudou?**
→ [CHANGELOG.md](CHANGELOG.md)

**...adicionar um novo endpoint?**
→ [backend/src/controllers/](backend/src/controllers/)

**...criar uma nova página?**
→ [frontend/src/pages/](frontend/src/pages/)

**...modificar o banco?**
→ [backend/prisma/schema.prisma](backend/prisma/schema.prisma)

**...adicionar testes?**
→ [backend/src/__tests__/](backend/src/__tests__/)

---

## 📊 Estatísticas

- **Total de Arquivos**: 49
- **Linhas de Código**: ~15.000
- **Arquivos TypeScript**: 25+
- **Páginas React**: 6
- **Endpoints API**: 12
- **Testes**: 15+
- **Documentação**: 8 arquivos markdown

---

## ✅ Checklist de Uso

### Primeiro Uso
- [ ] Ler README.md
- [ ] Seguir QUICKSTART.md
- [ ] Executar projeto localmente
- [ ] Testar endpoints (API.md)
- [ ] Explorar frontend

### Desenvolvimento
- [ ] Configurar .env
- [ ] Rodar migrations
- [ ] Executar seed
- [ ] Iniciar servidores
- [ ] Acessar Prisma Studio

### Deploy
- [ ] Ler DEPLOY.md
- [ ] Escolher plataforma
- [ ] Configurar env vars
- [ ] Fazer deploy
- [ ] Testar produção

### Contribuição
- [ ] Ler CONTRIBUTING.md
- [ ] Fork repositório
- [ ] Criar branch
- [ ] Fazer commits
- [ ] Abrir Pull Request

---

## 🆘 Ajuda

**Problemas?** Consulte:
1. QUICKSTART.md - Seção Troubleshooting
2. DEPLOY.md - Seção Troubleshooting
3. Issues no GitHub

**Dúvidas?**
1. Leia a documentação completa
2. Verifique exemplos nos arquivos
3. Consulte os comentários no código

---

## 🎉 Pronto!

Você agora sabe onde encontrar **TUDO** no projeto!

Bom desenvolvimento! 🚀

---

*Última atualização: 12/02/2026*

# Changelog

Todas as mudanças notáveis neste projeto serão documentadas neste arquivo.

O formato é baseado em [Keep a Changelog](https://keepachangelog.com/pt-BR/1.0.0/),
e este projeto adere ao [Semantic Versioning](https://semver.org/lang/pt-BR/).

## [1.0.0] - 2026-02-12

### ✨ Adicionado
- Sistema completo de autenticação com JWT
  - Registro de usuários
  - Login
  - Gerenciamento de perfil
  - Alteração de senha
- API REST completa para eventos
  - CRUD de eventos
  - Busca por proximidade geográfica
  - Sistema de recomendação sensível ao contexto
  - Filtros avançados (tipo, bairro, gratuito, data)
- Extração automática de eventos com IA Generativa (Groq/Llama)
  - Processamento de posts do Instagram
  - Detecção de duplicatas
  - Geocoding de endereços
  - Geração de Schema.org/Event
- Frontend React moderno
  - Listagem de eventos com filtros
  - Página de detalhes de eventos
  - Mapa interativo com Leaflet
  - Sistema de autenticação integrado
  - Design responsivo com Tailwind CSS
- Banco de dados PostgreSQL com PostGIS
  - Modelo dimensional completo
  - Suporte geoespacial nativo
  - Migrations e seeds
- Sistema de jobs agendados
  - Scraper automático de eventos
  - Limpeza de eventos antigos
  - Atualização de métricas
- Testes unitários (Jest)
  - Cobertura de utilitários geográficos
- Docker Compose para desenvolvimento
- Documentação completa
  - README detalhado
  - Guia de início rápido (QUICKSTART)
  - Guia de deploy (DEPLOY)
  - Guia de contribuição (CONTRIBUTING)
  - Documentação da API (API)

### 🎨 Design
- Paleta de cores temática do Recife
- Interface moderna e intuitiva
- Componentes reutilizáveis
- Animações suaves
- Acessibilidade básica

### 🔧 Infraestrutura
- Configuração Docker completa
- Scripts de build e deploy
- CI/CD pronto (GitHub Actions)
- Suporte para deploy no Render/Vercel/Railway

### 📊 Dados
- 8 eventos de exemplo (seed)
- Algoritmo de scoring para recomendações
- Cálculo de distância com fórmula de Haversine
- Identificação de zonas geográficas do Recife
- Detecção de áreas periféricas

---

## [0.1.0] - 2026-01-15

### ✨ Adicionado
- Estrutura inicial do projeto
- Configuração básica do backend (Node.js + Express)
- Configuração básica do frontend (React + Vite)
- Schema do banco de dados (Prisma)
- Rotas de exemplo

---

## Tipos de Mudanças

- `✨ Adicionado` para novas funcionalidades
- `🔧 Alterado` para mudanças em funcionalidades existentes
- `🐛 Corrigido` para correções de bugs
- `⚠️ Descontinuado` para funcionalidades que serão removidas
- `🗑️ Removido` para funcionalidades removidas
- `🔒 Segurança` para correções de vulnerabilidades

---

## Links

[1.0.0]: https://github.com/seu-usuario/agenda-cultural-recife/releases/tag/v1.0.0
[0.1.0]: https://github.com/seu-usuario/agenda-cultural-recife/releases/tag/v0.1.0

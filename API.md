# 📡 Documentação da API

Base URL: `http://localhost:3001/api` (desenvolvimento) | `https://sua-api.com/api` (produção)

---

## 🔐 Autenticação

A API usa **JWT (JSON Web Tokens)** para autenticação.

### Obter Token

**POST** `/auth/login`

```json
{
  "email": "usuario@example.com",
  "password": "senha123"
}
```

**Resposta (200 OK):**
```json
{
  "usuario": {
    "id": "uuid",
    "nome": "Nome do Usuário",
    "email": "usuario@example.com",
    "createdAt": "2026-02-12T10:00:00.000Z"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### Usar Token

Incluir header em requisições protegidas:

```
Authorization: Bearer SEU_TOKEN_AQUI
```

---

## 📍 Endpoints

### Autenticação

#### Registrar Usuário
**POST** `/auth/register`

**Body:**
```json
{
  "nome": "Nome Completo",
  "email": "email@example.com",
  "password": "senha123"
}
```

**Resposta (201 Created):**
```json
{
  "usuario": { ... },
  "token": "..."
}
```

**Erros:**
- `400` - Dados inválidos
- `409` - Email já cadastrado

---

#### Login
**POST** `/auth/login`

**Body:**
```json
{
  "email": "email@example.com",
  "password": "senha123"
}
```

**Resposta (200 OK):**
```json
{
  "usuario": { ... },
  "token": "..."
}
```

**Erros:**
- `400` - Dados inválidos
- `401` - Credenciais inválidas

---

#### Obter Usuário Atual
**GET** `/auth/me` 🔒

**Headers:**
```
Authorization: Bearer TOKEN
```

**Resposta (200 OK):**
```json
{
  "id": "uuid",
  "nome": "Nome do Usuário",
  "email": "email@example.com",
  "createdAt": "2026-02-12T10:00:00.000Z",
  "updatedAt": "2026-02-12T10:00:00.000Z"
}
```

**Erros:**
- `401` - Não autenticado
- `404` - Usuário não encontrado

---

#### Atualizar Perfil
**PUT** `/auth/profile` 🔒

**Headers:**
```
Authorization: Bearer TOKEN
```

**Body:**
```json
{
  "nome": "Novo Nome"
}
```

**Resposta (200 OK):**
```json
{
  "id": "uuid",
  "nome": "Novo Nome",
  "email": "email@example.com",
  "updatedAt": "2026-02-12T11:00:00.000Z"
}
```

---

#### Alterar Senha
**POST** `/auth/change-password` 🔒

**Headers:**
```
Authorization: Bearer TOKEN
```

**Body:**
```json
{
  "senhaAtual": "senha123",
  "novaSenha": "novaSenha456"
}
```

**Resposta (200 OK):**
```json
{
  "message": "Senha alterada com sucesso"
}
```

**Erros:**
- `400` - Senha nova muito curta
- `401` - Senha atual incorreta

---

### Eventos

#### Listar Eventos
**GET** `/eventos`

**Query Parameters:**
- `tipo` (opcional): Tipo do evento (SHOW, TEATRO, etc)
- `bairro` (opcional): Filtrar por bairro
- `ehGratuito` (opcional): `true` ou `false`
- `dataInicio` (opcional): Data inicial (ISO 8601)
- `dataFim` (opcional): Data final (ISO 8601)
- `limit` (opcional): Limite de resultados (padrão: 50)
- `offset` (opcional): Paginação (padrão: 0)

**Exemplo:**
```
GET /eventos?tipo=SHOW&ehGratuito=true&limit=10
```

**Resposta (200 OK):**
```json
{
  "eventos": [
    {
      "id": "uuid",
      "nome": "Show de Frevo",
      "descricao": "Apresentação tradicional...",
      "dataInicio": "2026-02-20T18:00:00.000Z",
      "dataFim": "2026-02-20T22:00:00.000Z",
      "localNome": "Marco Zero",
      "localEndereco": "Praça Rio Branco",
      "localBairro": "Recife Antigo",
      "localCidade": "Recife",
      "localZona": "CENTRO",
      "ehPeriferia": false,
      "latitude": -8.0631,
      "longitude": -34.8711,
      "tipo": "CULTURA_POPULAR",
      "categoria": null,
      "preco": null,
      "ehGratuito": true,
      "urlOrigem": "https://...",
      "imagemUrl": "https://...",
      "fonte": "INSTAGRAM",
      "visualizacoes": 150,
      "compartilhamentos": 25,
      "ativo": true,
      "verificado": true,
      "createdAt": "2026-02-10T10:00:00.000Z",
      "updatedAt": "2026-02-10T10:00:00.000Z"
    }
  ],
  "metadata": {
    "total": 42,
    "limit": 10,
    "offset": 0
  }
}
```

---

#### Buscar Evento por ID
**GET** `/eventos/:id`

**Exemplo:**
```
GET /eventos/123e4567-e89b-12d3-a456-426614174000
```

**Resposta (200 OK):**
```json
{
  "id": "uuid",
  "nome": "Show de Frevo",
  ...
}
```

**Erros:**
- `404` - Evento não encontrado

**Observação:** Incrementa contador de visualizações automaticamente.

---

#### Eventos Próximos
**GET** `/eventos/proximos`

**Query Parameters:**
- `lat` (obrigatório): Latitude
- `lng` (obrigatório): Longitude
- `raio` (opcional): Raio em km (padrão: 5)

**Exemplo:**
```
GET /eventos/proximos?lat=-8.0476&lng=-34.877&raio=10
```

**Resposta (200 OK):**
```json
{
  "eventos": [
    {
      "id": "uuid",
      "nome": "Show de Frevo",
      ...
      "distancia": 2.34
    }
  ],
  "metadata": {
    "total": 15,
    "raio": 10,
    "centro": {
      "latitude": -8.0476,
      "longitude": -34.877
    }
  }
}
```

**Erros:**
- `400` - Latitude e longitude são obrigatórias

---

#### Eventos Recomendados
**GET** `/eventos/recomendados`

**Query Parameters:**
- `lat` (obrigatório): Latitude do usuário
- `lng` (obrigatório): Longitude do usuário
- `limit` (opcional): Número de recomendações (padrão: 10)

**Exemplo:**
```
GET /eventos/recomendados?lat=-8.0476&lng=-34.877&limit=5
```

**Resposta (200 OK):**
```json
{
  "eventos": [
    {
      "id": "uuid",
      "nome": "Show de Frevo",
      ...
      "score": 0.85
    }
  ]
}
```

**Algoritmo de Recomendação:**
- **40%** Proximidade geográfica
- **30%** Proximidade temporal (eventos próximos têm prioridade)
- **20%** Popularidade (visualizações + compartilhamentos)
- **10%** Gratuidade
- **Bonus** +5% para eventos da periferia

---

#### Criar Evento
**POST** `/eventos` 🔒

**Headers:**
```
Authorization: Bearer TOKEN
```

**Body:**
```json
{
  "nome": "Novo Evento",
  "descricao": "Descrição detalhada",
  "dataInicio": "2026-03-01T20:00:00.000Z",
  "dataFim": "2026-03-01T23:00:00.000Z",
  "localNome": "Teatro XYZ",
  "localEndereco": "Rua ABC, 123",
  "localBairro": "Boa Vista",
  "latitude": -8.0506,
  "longitude": -34.8895,
  "tipo": "TEATRO",
  "preco": 50.00,
  "ehGratuito": false,
  "imagemUrl": "https://...",
  "urlOrigem": "https://...",
  "fonte": "MANUAL"
}
```

**Resposta (201 Created):**
```json
{
  "id": "uuid",
  "nome": "Novo Evento",
  ...
}
```

**Erros:**
- `400` - Dados inválidos
- `401` - Não autenticado

---

#### Atualizar Evento
**PUT** `/eventos/:id` 🔒

**Headers:**
```
Authorization: Bearer TOKEN
```

**Body:** (campos opcionais)
```json
{
  "nome": "Nome Atualizado",
  "preco": 60.00
}
```

**Resposta (200 OK):**
```json
{
  "id": "uuid",
  "nome": "Nome Atualizado",
  ...
}
```

---

#### Deletar Evento
**DELETE** `/eventos/:id` 🔒

**Headers:**
```
Authorization: Bearer TOKEN
```

**Resposta (204 No Content)**

**Observação:** Soft delete - apenas marca `ativo: false`

---

## 🗺️ Tipos de Evento

```typescript
enum TipoEvento {
  SHOW
  TEATRO
  EXPOSICAO
  CINEMA
  FESTIVAL
  PALESTRA
  WORKSHOP
  DANCA
  LITERATURA
  ARTES_VISUAIS
  MUSICA
  CULTURA_POPULAR
  GASTRONOMIA
  OUTRO
}
```

---

## 📡 Fontes de Evento

```typescript
enum FonteEvento {
  INSTAGRAM
  FACEBOOK
  SITE_OFICIAL
  BLOG
  WHATSAPP
  MANUAL
  API_EXTERNA
}
```

---

## ❌ Códigos de Erro

| Código | Descrição |
|--------|-----------|
| 200 | OK |
| 201 | Created |
| 204 | No Content |
| 400 | Bad Request - Dados inválidos |
| 401 | Unauthorized - Token ausente/inválido |
| 404 | Not Found - Recurso não encontrado |
| 409 | Conflict - Conflito (ex: email duplicado) |
| 500 | Internal Server Error |

**Formato de Erro:**
```json
{
  "error": "Mensagem de erro",
  "detalhes": [
    {
      "campo": "email",
      "mensagem": "Email inválido"
    }
  ]
}
```

---

## 🔄 Rate Limiting

- **100 requisições** por minuto por IP
- **1000 requisições** por hora por usuário autenticado

**Headers de Rate Limit:**
```
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 95
X-RateLimit-Reset: 1640000000
```

---

## 📊 Exemplos de Uso

### JavaScript / Node.js

```javascript
const axios = require('axios');

const API_URL = 'http://localhost:3001/api';

// Login
const { data } = await axios.post(`${API_URL}/auth/login`, {
  email: 'usuario@example.com',
  password: 'senha123'
});

const token = data.token;

// Buscar eventos próximos
const eventos = await axios.get(`${API_URL}/eventos/proximos`, {
  params: {
    lat: -8.0476,
    lng: -34.877,
    raio: 5
  }
});

// Criar evento (autenticado)
const novoEvento = await axios.post(`${API_URL}/eventos`, {
  nome: 'Meu Evento',
  ...
}, {
  headers: {
    Authorization: `Bearer ${token}`
  }
});
```

### cURL

```bash
# Login
curl -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"teste@example.com","password":"123456"}'

# Listar eventos
curl http://localhost:3001/api/eventos?tipo=SHOW&ehGratuito=true

# Eventos próximos
curl "http://localhost:3001/api/eventos/proximos?lat=-8.0476&lng=-34.877&raio=5"

# Criar evento (com autenticação)
curl -X POST http://localhost:3001/api/eventos \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer TOKEN" \
  -d '{"nome":"Evento Teste",...}'
```

---

## 🧪 Testando a API

### Postman

1. Importar coleção: [link-para-collection.json]
2. Configurar environment: `API_URL = http://localhost:3001/api`
3. Executar testes

### Insomnia

1. Importar workspace: [link-para-workspace.json]
2. Testar endpoints

---

## 📚 Schema.org Support

Todos os eventos retornam dados no formato **Schema.org/Event** no campo `schemaOrgJson`:

```json
{
  "@context": "https://schema.org",
  "@type": "Event",
  "name": "Show de Frevo",
  "description": "...",
  "startDate": "2026-02-20T18:00:00Z",
  "endDate": "2026-02-20T22:00:00Z",
  "location": {
    "@type": "Place",
    "name": "Marco Zero",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Praça Rio Branco",
      "addressLocality": "Recife Antigo",
      "addressRegion": "PE",
      "addressCountry": "BR"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": -8.0631,
      "longitude": -34.8711
    }
  },
  "offers": {
    "@type": "Offer",
    "price": 0,
    "priceCurrency": "BRL",
    "availability": "https://schema.org/InStock"
  }
}
```

---

## 📞 Suporte

- **Issues**: [GitHub Issues](https://github.com/seu-repo/issues)
- **Email**: api@agendacultural.com
- **Docs**: [Documentação Completa](https://docs.agendacultural.com)

---

**Última atualização:** 12/02/2026

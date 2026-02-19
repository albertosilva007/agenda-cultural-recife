# 🤝 Guia de Contribuição

Obrigado por considerar contribuir com a Agenda Cultural Recife! Este documento orienta você sobre como participar do projeto.

---

## 📋 Índice

1. [Código de Conduta](#código-de-conduta)
2. [Como Posso Contribuir?](#como-posso-contribuir)
3. [Desenvolvimento Local](#desenvolvimento-local)
4. [Padrões de Código](#padrões-de-código)
5. [Processo de Pull Request](#processo-de-pull-request)
6. [Reportar Bugs](#reportar-bugs)
7. [Sugerir Features](#sugerir-features)

---

## 📜 Código de Conduta

Este projeto adota um Código de Conduta baseado no [Contributor Covenant](https://www.contributor-covenant.org/):

### Nosso Compromisso

- Respeito mútuo entre todos os participantes
- Ambiente acolhedor e inclusivo
- Foco em colaboração construtiva
- Zero tolerância a assédio ou discriminação

### Reportar Violações

Violações podem ser reportadas para: [seu-email@exemplo.com]

---

## 🎯 Como Posso Contribuir?

### Reportar Bugs

Encontrou um bug? Ajude-nos criando uma issue com:

1. Título claro e descritivo
2. Passos para reproduzir o problema
3. Comportamento esperado vs. atual
4. Screenshots (se aplicável)
5. Versão do Node, navegador, OS

**Template de Bug Report:**
```markdown
## Descrição do Bug
[Descrição clara do problema]

## Passos para Reproduzir
1. Vá para '...'
2. Clique em '...'
3. Role até '...'
4. Observe o erro

## Comportamento Esperado
[O que deveria acontecer]

## Screenshots
[Se aplicável]

## Ambiente
- OS: [ex: Windows 10, macOS 13]
- Navegador: [ex: Chrome 120]
- Node: [ex: 20.11.0]
```

### Sugerir Features

Tem uma ideia? Crie uma issue de feature request:

1. Explique o problema que resolve
2. Descreva a solução proposta
3. Considere alternativas
4. Adicione contexto adicional

**Template de Feature Request:**
```markdown
## Problema
[Qual problema esta feature resolve?]

## Solução Proposta
[Como você imagina a solução?]

## Alternativas Consideradas
[Outras abordagens que você pensou?]

## Contexto Adicional
[Screenshots, links, exemplos]
```

### Contribuir com Código

1. **Fork** o repositório
2. **Clone** seu fork
3. **Crie** uma branch: `git checkout -b feature/minha-feature`
4. **Faça** suas alterações
5. **Teste** seu código
6. **Commit**: `git commit -m 'feat: adiciona nova feature'`
7. **Push**: `git push origin feature/minha-feature`
8. Abra um **Pull Request**

### Contribuir com Documentação

Documentação sempre pode melhorar! Contribua com:

- Correções de typos
- Clarificação de instruções
- Novos exemplos
- Traduções
- Melhoria de READMEs

---

## 💻 Desenvolvimento Local

### Pré-requisitos

```bash
# Versões mínimas
node --version  # >= 20.0.0
npm --version   # >= 10.0.0
```

### Setup

```bash
# 1. Fork e clone
git clone https://github.com/seu-usuario/agenda-cultural-recife.git
cd agenda-cultural-recife

# 2. Instalar dependências
cd backend && npm install
cd ../frontend && npm install

# 3. Configurar .env (ver QUICKSTART.md)

# 4. Iniciar banco de dados
# Opção A: Docker
docker-compose up -d postgres redis

# Opção B: Local
# (PostgreSQL e Redis já instalados)

# 5. Rodar migrations e seed
cd backend
npx prisma migrate dev
npm run prisma:seed

# 6. Iniciar servidores
# Terminal 1 - Backend
cd backend && npm run dev

# Terminal 2 - Frontend
cd frontend && npm run dev
```

### Estrutura do Projeto

```
agenda-cultural-recife/
├── backend/
│   ├── src/
│   │   ├── controllers/    # Lógica de rotas
│   │   ├── services/       # Lógica de negócio
│   │   ├── middlewares/    # Middlewares Express
│   │   ├── routes/         # Definição de rotas
│   │   ├── utils/          # Funções auxiliares
│   │   ├── jobs/           # Jobs agendados
│   │   └── __tests__/      # Testes
│   ├── prisma/
│   │   ├── schema.prisma   # Schema do banco
│   │   └── seed.ts         # Dados iniciais
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/     # Componentes React
│   │   ├── pages/          # Páginas
│   │   ├── services/       # API calls
│   │   ├── store/          # Estado global (Zustand)
│   │   ├── types/          # TypeScript types
│   │   └── utils/          # Helpers
│   └── package.json
│
└── docker-compose.yml
```

---

## 📐 Padrões de Código

### TypeScript

- Sempre use TypeScript
- Evite `any` - prefira `unknown` quando necessário
- Use interfaces para objetos
- Use types para uniões/interseções

```typescript
// ✅ Bom
interface Usuario {
  id: string;
  nome: string;
  email: string;
}

// ❌ Evite
const usuario: any = { ... };
```

### Nomenclatura

- **Arquivos**: `kebab-case` (ex: `auth.controller.ts`)
- **Componentes React**: `PascalCase` (ex: `EventoCard.tsx`)
- **Funções**: `camelCase` (ex: `calcularDistancia`)
- **Constantes**: `UPPER_SNAKE_CASE` (ex: `API_BASE_URL`)

### Commits

Seguimos [Conventional Commits](https://www.conventionalcommits.org/):

```bash
# Tipos de commit
feat:     # Nova feature
fix:      # Correção de bug
docs:     # Documentação
style:    # Formatação (não afeta código)
refactor: # Refatoração
test:     # Testes
chore:    # Manutenção

# Exemplos
git commit -m "feat: adiciona busca por bairro"
git commit -m "fix: corrige cálculo de distância"
git commit -m "docs: atualiza README com novos endpoints"
```

### Formatação

```bash
# Backend e Frontend usam ESLint + Prettier
npm run lint
npm run format
```

### Testes

```bash
# Escreva testes para novas features
npm test

# Coverage mínimo: 70%
npm run test:coverage
```

**Exemplo de teste:**

```typescript
describe('calcularDistancia', () => {
  it('deve calcular distância corretamente', () => {
    const distancia = calcularDistancia(-8.0476, -34.877, -8.1289, -34.8972);
    expect(distancia).toBeGreaterThan(7);
    expect(distancia).toBeLessThan(9);
  });
});
```

---

## 🔄 Processo de Pull Request

### Antes de Submeter

- [ ] Código compila sem erros
- [ ] Testes passam: `npm test`
- [ ] Lint passa: `npm run lint`
- [ ] Documentação atualizada
- [ ] Commits seguem padrão Conventional

### Checklist do PR

```markdown
## Descrição
[Descreva suas mudanças]

## Tipo de Mudança
- [ ] 🐛 Bug fix
- [ ] ✨ Nova feature
- [ ] 💥 Breaking change
- [ ] 📝 Documentação

## Checklist
- [ ] Código testado localmente
- [ ] Testes adicionados/atualizados
- [ ] Documentação atualizada
- [ ] Sem warnings no lint
- [ ] Branch atualizada com main

## Screenshots
[Se aplicável]

## Issues Relacionadas
Closes #123
```

### Processo de Review

1. Pelo menos 1 aprovação necessária
2. CI/CD deve passar (testes, lint)
3. Conflitos resolvidos
4. Commits squashados se necessário

---

## 🐛 Reportar Bugs

### Prioridades

- **P0 - Crítico**: Sistema fora do ar, perda de dados
- **P1 - Alto**: Feature principal quebrada
- **P2 - Médio**: Bug afeta alguns usuários
- **P3 - Baixo**: Melhoria cosmética

### Como Reportar

1. Verifique se já não foi reportado
2. Use o template de bug report
3. Seja específico e objetivo
4. Adicione screenshots/logs
5. Sugira correção se possível

---

## 💡 Sugerir Features

### Antes de Sugerir

1. Verifique issues existentes
2. Confirme alinhamento com visão do projeto
3. Considere impacto e esforço
4. Pense em casos de uso reais

### Processo de Aprovação

1. Issue criada e rotulada
2. Discussão com mantenedores
3. Aprovação ou feedback
4. Priorização no roadmap
5. Implementação

---

## 🎨 Áreas para Contribuir

### Backend
- Novos scrapers (Twitter, TikTok)
- Otimização de queries
- Testes de integração
- Documentação de API

### Frontend
- Componentes reutilizáveis
- Melhorias de UX
- Acessibilidade (WCAG)
- Testes E2E

### DevOps
- Otimização de Docker
- CI/CD
- Monitoramento
- Scripts de deploy

### Dados
- Geocoding de endereços
- Classificação de eventos
- Detecção de duplicatas
- Analytics

### Documentação
- Tutoriais
- Exemplos de uso
- Traduções
- Videos

---

## 🌟 Reconhecimento

Contribuidores são listados em:
- README.md (seção Contributors)
- CHANGELOG.md (por release)

---

## 📞 Dúvidas?

- **Issues**: Para bugs e features
- **Discussions**: Para perguntas e ideias
- **Email**: [seu-email@exemplo.com]
- **Discord**: [link-do-servidor]

---

## 📚 Recursos Adicionais

- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [React Docs](https://react.dev/)
- [Prisma Docs](https://www.prisma.io/docs)
- [Conventional Commits](https://www.conventionalcommits.org/)

---

**Obrigado por contribuir! 🙏**

Cada contribuição, por menor que seja, faz diferença para democratizar o acesso à cultura no Recife! ❤️

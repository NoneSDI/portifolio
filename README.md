# Portfolio Manager - Portfólio Profissional Completo

Um portfólio profissional moderno e completo desenvolvido com React, Node.js e TypeScript. Inclui um painel administrativo para gerenciar projetos, skills e links sociais com design clean, animações suaves e responsividade total.

## 🎨 Características

- **Frontend Moderno**: Interface limpa e intuitiva com React 19 e Tailwind CSS 4
- **Backend Robusto**: API tRPC com Node.js e Express
- **Banco de Dados**: MySQL com Drizzle ORM
- **Autenticação**: Sistema de autenticação OAuth integrado
- **Painel Admin**: Dashboard completo para gerenciar conteúdo
- **Design Responsivo**: Funciona perfeitamente em desktop, tablet e mobile
- **Animações**: Transições suaves e interações agradáveis
- **Paleta de Cores**: Azul, preto e branco para um look profissional
- **TypeScript**: Tipagem completa para segurança e produtividade

## 🚀 Começando

### Pré-requisitos

- Node.js 18+
- npm ou pnpm
- Banco de dados MySQL

### Instalação

1. Clone o repositório:
```bash
git clone <seu-repositorio>
cd portfolio-app
```

2. Instale as dependências:
```bash
pnpm install
```

3. Configure as variáveis de ambiente:
```bash
cp .env.example .env
```

4. Configure seu banco de dados no arquivo `.env`:
```
DATABASE_URL="mysql://usuario:senha@localhost:3306/portfolio"
```

5. Execute as migrações:
```bash
pnpm db:push
```

6. Inicie o servidor de desenvolvimento:
```bash
pnpm dev
```

O aplicativo estará disponível em `http://localhost:3000`

## 📁 Estrutura do Projeto

```
portfolio-app/
├── client/                 # Frontend React
│   ├── src/
│   │   ├── pages/         # Páginas da aplicação
│   │   │   ├── Home.tsx   # Página pública do portfólio
│   │   │   ├── Admin.tsx  # Painel administrativo
│   │   │   └── admin/     # Páginas do admin
│   │   ├── components/    # Componentes reutilizáveis
│   │   ├── lib/           # Utilitários e configurações
│   │   └── index.css      # Estilos globais
│   └── index.html         # HTML principal
├── server/                # Backend Node.js
│   ├── routers.ts         # Definição das rotas tRPC
│   ├── db.ts              # Funções de banco de dados
│   └── _core/             # Configurações internas
├── drizzle/               # Migrações e schema
│   └── schema.ts          # Definição das tabelas
├── storage/               # Utilitários de armazenamento
└── shared/                # Código compartilhado

```

## 🔧 Configuração

### Variáveis de Ambiente

As seguintes variáveis de ambiente são necessárias:

| Variável | Descrição |
|----------|-----------|
| `DATABASE_URL` | String de conexão do MySQL |
| `JWT_SECRET` | Chave secreta para JWT |
| `VITE_APP_ID` | ID da aplicação OAuth |
| `OAUTH_SERVER_URL` | URL do servidor OAuth |
| `VITE_OAUTH_PORTAL_URL` | URL do portal OAuth |
| `OWNER_OPEN_ID` | OpenID do proprietário |
| `OWNER_NAME` | Nome do proprietário |
| `VITE_APP_TITLE` | Título da aplicação |
| `VITE_APP_LOGO` | URL do logo |

## 📚 Banco de Dados

### Tabelas

#### `users`
Armazena informações dos usuários autenticados.

| Campo | Tipo | Descrição |
|-------|------|-----------|
| `id` | INT | ID único |
| `openId` | VARCHAR | ID OAuth único |
| `name` | TEXT | Nome do usuário |
| `email` | VARCHAR | Email |
| `role` | ENUM | Papel (user/admin) |
| `createdAt` | TIMESTAMP | Data de criação |
| `updatedAt` | TIMESTAMP | Data de atualização |

#### `projects`
Armazena os projetos do portfólio.

| Campo | Tipo | Descrição |
|-------|------|-----------|
| `id` | INT | ID único |
| `title` | VARCHAR | Título do projeto |
| `description` | TEXT | Descrição |
| `imageUrl` | TEXT | URL da imagem |
| `projectUrl` | VARCHAR | URL do projeto |
| `technologies` | TEXT | JSON com tecnologias |
| `order` | INT | Ordem de exibição |
| `createdAt` | TIMESTAMP | Data de criação |
| `updatedAt` | TIMESTAMP | Data de atualização |

#### `skills`
Armazena as habilidades e tecnologias.

| Campo | Tipo | Descrição |
|-------|------|-----------|
| `id` | INT | ID único |
| `name` | VARCHAR | Nome da skill |
| `category` | VARCHAR | Categoria |
| `level` | INT | Nível (0-100) |
| `order` | INT | Ordem de exibição |
| `createdAt` | TIMESTAMP | Data de criação |
| `updatedAt` | TIMESTAMP | Data de atualização |

#### `socialLinks`
Armazena os links de redes sociais.

| Campo | Tipo | Descrição |
|-------|------|-----------|
| `id` | INT | ID único |
| `platform` | VARCHAR | Plataforma (github, linkedin, etc) |
| `url` | VARCHAR | URL do perfil |
| `icon` | VARCHAR | Nome do ícone |
| `order` | INT | Ordem de exibição |
| `createdAt` | TIMESTAMP | Data de criação |
| `updatedAt` | TIMESTAMP | Data de atualização |

## 🛣️ API tRPC

### Procedures Públicas

#### `portfolio.projects`
Retorna todos os projetos.

```typescript
const { data: projects } = trpc.portfolio.projects.useQuery();
```

#### `portfolio.skills`
Retorna todas as skills.

```typescript
const { data: skills } = trpc.portfolio.skills.useQuery();
```

#### `portfolio.socialLinks`
Retorna todos os links sociais.

```typescript
const { data: links } = trpc.portfolio.socialLinks.useQuery();
```

### Procedures Protegidas (Admin)

#### `portfolio.createProject`
Cria um novo projeto.

```typescript
const createMutation = trpc.portfolio.createProject.useMutation();
await createMutation.mutateAsync({
  title: "Meu Projeto",
  description: "Descrição",
  imageUrl: "https://...",
  projectUrl: "https://...",
  technologies: JSON.stringify(["React", "Node.js"]),
  order: 0
});
```

#### `portfolio.updateProject`
Atualiza um projeto existente.

```typescript
await updateMutation.mutateAsync({
  id: 1,
  title: "Novo Título",
  // ... outros campos
});
```

#### `portfolio.deleteProject`
Deleta um projeto.

```typescript
await deleteMutation.mutateAsync(projectId);
```

Operações similares existem para `createSkill`, `updateSkill`, `deleteSkill`, `createSocialLink`, `updateSocialLink` e `deleteSocialLink`.

## 🎯 Páginas

### Página Pública (Home)

A página inicial do portfólio inclui:

- **Header**: Navegação com links para seções
- **Hero Section**: Apresentação pessoal com CTA
- **Projects Section**: Grid de projetos com cards animados
- **Skills Section**: Exibição de tecnologias por categoria
- **Contact Section**: Links para redes sociais
- **Footer**: Informações e links rápidos

### Painel Administrativo

Acessível em `/admin` com autenticação obrigatória:

#### Dashboard
Visão geral com estatísticas:
- Total de projetos
- Total de skills
- Total de links sociais

#### Gerenciamento de Projetos
- Listar todos os projetos
- Criar novo projeto
- Editar projeto existente
- Deletar projeto
- Visualizar projeto

#### Gerenciamento de Skills
- Listar skills por categoria
- Criar nova skill
- Editar skill
- Deletar skill
- Visualizar nível de proficiência

#### Gerenciamento de Links Sociais
- Listar links
- Criar novo link
- Editar link
- Deletar link

## 🎨 Design e Estilo

### Paleta de Cores

- **Primária**: Azul (#0066FF)
- **Secundária**: Preto (#000000)
- **Terciária**: Branco (#FFFFFF)
- **Acentos**: Tons de cinza

### Tipografia

- **Títulos**: Fonte sans-serif bold
- **Corpo**: Fonte sans-serif regular
- **Código**: Fonte monospace

### Animações

- **Fade In**: Transição suave de opacidade
- **Slide In**: Movimento lateral com fade
- **Scale**: Zoom com fade
- **Hover Effects**: Transições ao passar o mouse

## 🔐 Autenticação

O sistema utiliza OAuth para autenticação. Apenas usuários com role `admin` podem acessar o painel administrativo.

### Fluxo de Autenticação

1. Usuário clica em "Entrar"
2. Redirecionado para portal OAuth
3. Após autenticação, retorna com token
4. Token armazenado em cookie seguro
5. Requisições subsequentes incluem o token

## 📱 Responsividade

O design é totalmente responsivo:

- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

Todos os componentes se adaptam automaticamente ao tamanho da tela.

## 🚀 Deploy

### Preparação

1. Certifique-se de que todas as variáveis de ambiente estão configuradas
2. Execute os testes: `pnpm test`
3. Faça o build: `pnpm build`

### Produção

```bash
# Build
pnpm build

# Inicie o servidor
pnpm start
```

## 📦 Dependências Principais

- **Frontend**: React 19, Tailwind CSS 4, Wouter, Lucide Icons
- **Backend**: Express, tRPC, Drizzle ORM
- **Database**: MySQL
- **Utilitários**: TypeScript, Vite, Sonner (Toast)

## 🐛 Troubleshooting

### Erro de Conexão com Banco de Dados

Verifique se:
- MySQL está rodando
- `DATABASE_URL` está correto
- Banco de dados foi criado

### Erro de Autenticação

Verifique se:
- `VITE_APP_ID` está correto
- `OAUTH_SERVER_URL` está acessível
- Cookies estão habilitados

### Componentes não carregam

Verifique se:
- `pnpm install` foi executado
- Servidor está rodando
- Não há erros no console

## 📝 Licença

Este projeto está licenciado sob a MIT License.

## 👨‍💻 Autor

Desenvolvido como um portfólio profissional completo.

## 🤝 Contribuindo

Contribuições são bem-vindas! Por favor, abra uma issue ou pull request.

## 📞 Suporte

Para suporte, abra uma issue no repositório.

---

**Versão**: 1.0.0  
**Última atualização**: 2024


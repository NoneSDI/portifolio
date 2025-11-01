# 🚀 Guia Rápido - Portfolio Manager

## ⚡ Início Rápido (5 minutos)

### 1. Instalação

```bash
# Descompacte o arquivo
unzip portfolio-app.zip
cd portfolio-app

# Instale as dependências
pnpm install
```

### 2. Configuração do Banco de Dados

```bash
# Execute as migrações
pnpm db:push
```

### 3. Inicie o Servidor

```bash
# Modo desenvolvimento
pnpm dev
```

Acesse em: `http://localhost:3000`

---

## 📖 Guia de Uso

### 🌐 Página Pública (Home)

A página inicial exibe seu portfólio com:

1. **Header**: Navegação com links para seções
2. **Hero Section**: Sua apresentação pessoal
3. **Projetos**: Grid de seus projetos
4. **Skills**: Suas tecnologias por categoria
5. **Contato**: Links para redes sociais
6. **Footer**: Informações gerais

### 🔐 Acessar o Painel Admin

1. Clique em **"Entrar"** no canto superior direito
2. Faça login com sua conta
3. Clique em **"Painel Admin"** após autenticado
4. Você será redirecionado para `/admin`

### 📋 Gerenciar Projetos

**Adicionar Projeto:**
1. Vá para **Projetos** no menu lateral
2. Clique em **"Novo Projeto"**
3. Preencha os campos:
   - **Título**: Nome do projeto
   - **Descrição**: Descrição detalhada
   - **URL da Imagem**: Link da imagem do projeto
   - **URL do Projeto**: Link para acessar o projeto
   - **Tecnologias**: Separadas por vírgula (React, Node.js, etc)
4. Clique em **"Criar Projeto"**

**Editar Projeto:**
1. Na lista de projetos, clique no ícone **✏️ (editar)**
2. Modifique os dados
3. Clique em **"Atualizar Projeto"**

**Deletar Projeto:**
1. Na lista de projetos, clique no ícone **🗑️ (deletar)**
2. Confirme a exclusão

### 🎯 Gerenciar Skills

**Adicionar Skill:**
1. Vá para **Skills** no menu lateral
2. Clique em **"Nova Skill"**
3. Preencha os campos:
   - **Nome da Skill**: Ex: React, Node.js
   - **Categoria**: Ex: Frontend, Backend
   - **Nível**: Use o slider (0-100%)
4. Clique em **"Criar Skill"**

**Editar/Deletar:**
- Clique no ícone **✏️** para editar
- Clique no ícone **🗑️** para deletar

### 🔗 Gerenciar Links Sociais

**Adicionar Link:**
1. Vá para **Links Sociais** no menu lateral
2. Clique em **"Novo Link"**
3. Preencha os campos:
   - **Plataforma**: github, linkedin, email, twitter, etc
   - **URL**: Link completo do seu perfil
   - **Ícone**: Nome do ícone (opcional)
4. Clique em **"Criar Link"**

**Editar/Deletar:**
- Clique no ícone **✏️** para editar
- Clique no ícone **🗑️** para deletar

### 📊 Dashboard

O dashboard mostra:
- Total de projetos
- Total de skills
- Total de links sociais

---

## 🎨 Personalizações

### Mudar Título e Logo

1. Acesse as **Configurações** do projeto
2. Vá para **General**
3. Atualize:
   - **Website Name**: Título do seu portfólio
   - **Website Logo**: URL da sua logo

### Cores e Tema

O projeto usa as cores:
- **Azul**: #0066FF (primária)
- **Preto**: #000000 (secundária)
- **Branco**: #FFFFFF (terciária)

Para mudar as cores, edite `client/src/index.css`

### Tipografia

Modifique as fontes em `client/index.html` (Google Fonts)

---

## 🔧 Variáveis de Ambiente

Crie um arquivo `.env` na raiz do projeto:

```env
# Banco de Dados
DATABASE_URL=mysql://usuario:senha@localhost:3306/portfolio

# Autenticação
JWT_SECRET=sua-chave-secreta-aqui
VITE_APP_ID=seu-app-id
OAUTH_SERVER_URL=https://api.manus.im
VITE_OAUTH_PORTAL_URL=https://portal.manus.im

# Informações do Proprietário
OWNER_OPEN_ID=seu-open-id
OWNER_NAME=Seu Nome

# Branding
VITE_APP_TITLE=Portfolio Manager
VITE_APP_LOGO=https://seu-logo.png
```

---

## 📁 Estrutura de Arquivos Importantes

```
portfolio-app/
├── client/src/
│   ├── pages/
│   │   ├── Home.tsx          ← Página pública
│   │   ├── Admin.tsx         ← Painel admin
│   │   └── admin/
│   │       ├── AdminDashboard.tsx
│   │       ├── AdminProjects.tsx
│   │       ├── AdminSkills.tsx
│   │       └── AdminLinks.tsx
│   └── index.css             ← Estilos globais
├── server/
│   ├── routers.ts            ← API tRPC
│   └── db.ts                 ← Banco de dados
├── drizzle/
│   └── schema.ts             ← Estrutura do BD
└── README.md                 ← Documentação completa
```

---

## 🚀 Deploy

### Build para Produção

```bash
# Gera build otimizado
pnpm build

# Inicia o servidor de produção
pnpm start
```

### Variáveis de Produção

Certifique-se de configurar todas as variáveis de ambiente em produção:
- `DATABASE_URL` com credenciais seguras
- `JWT_SECRET` com uma chave forte
- URLs corretas para OAuth

---

## 🐛 Troubleshooting

### Erro: "Cannot find module"
```bash
# Reinstale as dependências
rm -rf node_modules
pnpm install
```

### Erro: "Database connection failed"
- Verifique se MySQL está rodando
- Confirme a `DATABASE_URL` está correta
- Execute `pnpm db:push` novamente

### Erro: "Cannot login"
- Verifique as credenciais OAuth
- Confirme que `VITE_APP_ID` está correto
- Limpe os cookies do navegador

### Porta 3000 já em uso
```bash
# Use outra porta
PORT=3001 pnpm dev
```

---

## 📚 Recursos Adicionais

- **React**: https://react.dev
- **Tailwind CSS**: https://tailwindcss.com
- **tRPC**: https://trpc.io
- **Drizzle ORM**: https://orm.drizzle.team

---

## 💡 Dicas

1. **Animações**: Adicione classes como `animate-fadeInUp` aos elementos
2. **Responsividade**: Use breakpoints Tailwind (sm, md, lg, xl)
3. **Ícones**: Use Lucide Icons (já inclusos)
4. **Componentes**: Reutilize componentes do `client/src/components/ui/`

---

## 🤝 Suporte

Para dúvidas ou problemas:
1. Consulte o `README.md` para documentação completa
2. Verifique os arquivos de exemplo
3. Abra uma issue no repositório

---

**Versão**: 1.0.0  
**Última atualização**: 2024

Aproveite seu novo portfólio! 🎉


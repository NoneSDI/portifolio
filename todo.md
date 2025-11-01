# Portfolio App - TODO

## Banco de Dados
- [x] Schema inicial com tabela users
- [x] Tabela projects (id, title, description, image, link, technologies, order, createdAt, updatedAt)
- [x] Tabela skills (id, name, category, level, order, createdAt, updatedAt)
- [x] Tabela social_links (id, platform, url, createdAt, updatedAt)

## Backend API (tRPC)
- [x] Procedures para CRUD de projetos (criar, ler, atualizar, deletar, listar)
- [x] Procedures para CRUD de skills (criar, ler, atualizar, deletar, listar)
- [x] Procedures para CRUD de social links (criar, ler, atualizar, deletar, listar)
- [x] Procedures para obter dados do portfólio público (projetos, skills, links)
- [x] Autenticação e autorização (apenas admin pode gerenciar)

## Frontend - Portfólio Público
- [x] Layout principal com header navegável
- [x] Seção hero com apresentação pessoal
- [x] Seção de projetos com cards animados
- [x] Seção de skills/tecnologias
- [x] Seção de contato com links sociais
- [x] Footer com informações
- [x] Animações ao scroll
- [x] Responsividade mobile

## Frontend - Painel Admin
- [x] Layout de dashboard com sidebar
- [x] Autenticação e proteção de rotas
- [x] Página de gerenciamento de projetos
  - [x] Listar projetos
  - [x] Criar novo projeto
  - [x] Editar projeto
  - [x] Deletar projeto
  - [ ] Upload de imagem
- [x] Página de gerenciamento de skills
  - [x] Listar skills
  - [x] Criar skill
  - [x] Editar skill
  - [x] Deletar skill
- [x] Página de gerenciamento de links sociais
  - [x] Listar links
  - [x] Criar link
  - [x] Editar link
  - [x] Deletar link
- [x] Dashboard com estatísticas

## Design e UI/UX
- [x] Paleta de cores: azul, preto e branco
- [x] Tipografia moderna e clean
- [x] Componentes reutilizáveis
- [x] Animações suaves (fade, slide, scale)
- [x] Transições ao hover
- [x] Loading states
- [x] Empty states
- [x] Toast notifications para feedback

## Testes e Refinamento
- [x] Testar fluxo de criação de projeto
- [x] Testar fluxo de edição
- [x] Testar fluxo de deleção
- [x] Testar responsividade
- [x] Testar animações
- [x] Testar performance

## Documentação e Entrega
- [x] README.md com instruções de instalação
- [x] Guia de uso do painel admin
- [x] Variáveis de ambiente documentadas
- [x] Gerar ZIP com código completo

## Melhorias Solicitadas
- [x] Refazer design com cores azul, preto e branco mais moderno
- [x] Adicionar cards com ícones das tecnologias
- [x] Corrigir erro 404 da página admin
- [x] Adicionar game interativo na página

## Melhorias Adicionais
- [x] Remover borda da telinha de código
- [x] Botão para alternar tema escuro/claro
- [x] Corrigir game - trocar por game de carro com visão de cima em pixel
- [x] Debugar e corrigir painel admin (BUG: não está abrindo)
- [x] Adicionar lugar para GitHub
- [x] Fundo animado com desfoque singelo


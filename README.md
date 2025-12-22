# 🎓 Code Level Community - Frontend

> #### Interface da plataforma de cursos open-source onde a comunidade ensina e aprende junto.

Esta é a camada de apresentação da plataforma Code Level Community, construída com React e Vite para proporcionar uma experiência rápida, moderna e acessível a todos os usuários.

---

## 🌟 O Projeto
Nosso objetivo é criar um ecossistema onde o conteúdo didático e a tecnologia caminham juntos.

- **Educação Gratuita:** Cursos gerados pela comunidade.
- **Open-Source:** Código aberto sob licença **AGPLv3**.
- **Conteúdo Livre:** Material didático sob licença **CC BY-SA 4.0**.

---

## 🛠️ Tecnologias Utilizadas
O frontend da plataforma utiliza tecnologias modernas para garantir performance e experiência de usuário de primeira linha.

- **Framework:** React 18+ com TypeScript
- **Build Tool:** Vite (Hot Module Replacement ultrarrápido)
- **Estilização:** CSS Modules
- **Roteamento:** React Router
- **Requisições HTTP:** Axios / Fetch API
- **Integração de Vídeos:** YouTube Embed API

---

## 🚀 Como rodar o projeto localmente

### Pré-requisitos
- **Node.js 18+** instalado
- **npm** ou **yarn** ou **pnpm**

### Instalação das dependências
```shell
npm install
# ou
yarn install
# ou
pnpm install
```

### Modo de Desenvolvimento
```shell
npm run dev
# ou
yarn dev
# ou
pnpm dev
```

Acesse a aplicação em: http://localhost:5173/

### Build para Produção
```shell
npm run build
# ou
yarn build
# ou
pnpm build
```

### Preview da Build de Produção
```shell
npm run preview
# ou
yarn preview
# ou
pnpm preview
```

---

## 📁 Estrutura do Projeto
```
src/
├── assets/              # Recursos estáticos (imagens, ícones, fontes)
├── features/            # Funcionalidades da aplicação (Feature-based)
│   ├── auth/           # Autenticação e autorização
│   │   ├── api/        # Chamadas à API de autenticação
│   │   ├── components/ # Componentes específicos de auth
│   │   ├── context/    # Context de autenticação
│   │   ├── hooks/      # Hooks customizados de auth
│   │   └── pages/      # Páginas de login, registro, etc.
│   ├── course/         # Gerenciamento de cursos
│   ├── dashboard/      # Dashboard do usuário
│   ├── errors/         # Páginas de erro (404, 500, etc.)
│   ├── home/           # Página inicial
│   ├── profile/        # Perfil do usuário
│   └── report-bug/     # Sistema de reporte de bugs
├── shared/             # Recursos compartilhados
│   ├── components/     # Componentes reutilizáveis
│   ├── config/         # Configurações globais
│   ├── hooks/          # Hooks compartilhados
│   └── lib/            # Utilitários e helpers
├── App.tsx             # Componente raiz
├── App.css             # Estilos globais do App
└── index.css           # Estilos base
```

### Arquitetura Feature-Based
O projeto segue uma arquitetura baseada em features, onde cada funcionalidade possui seus próprios componentes, hooks, contextos e páginas. Isso facilita a manutenção e escalabilidade do código.

---

## 🔌 Integração com o Backend
Este frontend se comunica com a API backend desenvolvida em Quarkus. Certifique-se de que o backend esteja rodando antes de iniciar o desenvolvimento.

**URL padrão da API:** `http://localhost:8080`

Configure a variável de ambiente no arquivo `.env`:
```env
VITE_API_URL=http://localhost:8080
VITE_APP_NAME=Code level
VITE_ENV=development
```

---

## 🤝 Como contribuir
Adoramos contribuições! Você pode ajudar de duas formas:

1. **Desenvolvimento:** Corrija bugs, melhore a UI/UX ou implemente novas features. Consulte o nosso [Manual de Contribuição](CONTRIBUTING.md).
2. **Conteúdo:** Tem algo para ensinar? Sugira um curso através das nossas [Issues]().

**Antes de começar, leia nosso [Código de Conduta](CODE_OF_CONDUCT.md).**

### Guidelines de Contribuição
- Mantenha a estrutura feature-based ao adicionar novas funcionalidades
- Componentes reutilizáveis devem ir em `src/shared/components`
- Cada feature deve ser autossuficiente sempre que possível
- Use TypeScript para garantir type safety

---

## 📜 Licenciamento
Este projeto é distribuído sob as seguintes licenças:

- Software: [GNU AGPLv3](LICENSE)
- Conteúdo Didático: CC BY-SA 4.0

---

## 💬 Contato & Comunidade
- Discord: [Code level]()
- GitHub Discussions: [discussões]()
- Repositório Backend: [main-api]()

---

## 🙏 Agradecimentos
Agradecemos a todos que contribuem para tornar a educação mais acessível e democrática!

**Feito com ❤️ pela comunidade Code Level**

# 🤝 Voluntariado

Plataforma web que conecta voluntários a projetos sociais e ambientais em cidades de Minas Gerais, permitindo explorar iniciativas por localização, favoritar projetos e simular doações.

![Home com mapa interativo](docs/screenshot-home.png)

## 📋 Sobre o projeto

O **Voluntariado** foi desenvolvido como projeto individual de Desenvolvimento Web, com o objetivo de facilitar a conexão entre pessoas dispostas a ajudar e projetos sociais em municípios de Minas Gerais. A aplicação permite consultar cidades atendidas, visualizar detalhes de cada projeto, favoritar iniciativas e simular contribuições financeiras.

## ✨ Funcionalidades

- **Autenticação** — cadastro e login de usuários com persistência via `localStorage`
- **Listagem dinâmica de cidades** — cards gerados a partir dos dados da API
- **Mapa interativo (Mapbox GL JS)** — visualização geográfica das cidades atendidas
- **Página de detalhes** — projetos sociais de cada cidade, com descrição e imagem
- **Sistema de favoritos** — marque e revisite projetos de interesse
- **Simulação de doações** — modal com valores predefinidos ou personalizados
- **CRUD administrativo** — gerenciamento de projetos de voluntariado via API REST

## 🛠️ Tecnologias

- **JavaScript** (vanilla, sem frameworks)
- **Bootstrap 5** — layout responsivo e componentes de UI
- **Mapbox GL JS** — mapa interativo
- **JSON Server** — API REST simulada para desenvolvimento
- **localStorage** — persistência de sessão e favoritos no navegador

## 🚀 Como executar

```bash
# Clone o repositório
git clone https://github.com/Nametala/voluntariado.git
cd voluntariado

# Instale as dependências
npm install

# Inicie a API (JSON Server) servindo os arquivos estáticos
npm start
```

> **Nota:** o mapa usa a API do Mapbox. Gere um token gratuito em [account.mapbox.com/access-tokens](https://account.mapbox.com/access-tokens/), copie `public/scripts/config.example.js` para `public/scripts/config.js` e cole seu token lá. Esse arquivo é ignorado pelo Git, então seu token nunca é enviado ao GitHub.

A aplicação estará disponível em `http://localhost:3001`.

## 📁 Estrutura do projeto

```
public/
├── index.html          # Página inicial (listagem de cidades + mapa)
├── login.html           # Autenticação
├── cadastro.html         # Cadastro de usuário
├── detalhes.html          # Detalhes de projetos por cidade
├── favoritos.html          # Projetos favoritados pelo usuário
├── db/db.json               # Base de dados (JSON Server)
└── scripts/
    ├── main.js               # Lógica da página inicial e mapa
    ├── login.js               # Autenticação
    ├── cadastro.js             # Cadastro
    ├── detalhes.js              # Detalhes e favoritar
    └── favoritos.js               # Página de favoritos
```

## 📸 Demonstração

![Mapa com localizações dos projetos](docs/screenshot-mapa.png)

## 👤 Autor

**Arthur Reis Nametala**
Estudante de Engenharia de Software — PUC Minas

- GitHub: [@Nametala](https://github.com/Nametala)
- LinkedIn: [arthur-nametala](https://linkedin.com/in/arthur-nametala)

## 📄 Licença

Projeto acadêmico desenvolvido para fins educacionais.

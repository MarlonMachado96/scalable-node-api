# Atividade P1 - API Node.js / Express

API backend com autenticação JWT, CRUD em dois bancos de dados (NoSQL e SQL), testes de integração e containerização Docker.

## Funcionalidades

- **Autenticação JWT**: Registro e login de usuários com tokens JWT.
- **Autorização**: Rotas protegidas que exigem token válido.
- **CRUD NoSQL**: Gerenciamento de carros, motos e marcas de roupa em MongoDB.
- **CRUD SQL**: Gerenciamento de usuários em PostgreSQL.
- **Segurança**: Proteção com Helmet, CORS, validação de entrada, hash de senha com bcrypt.
- **Documentação Swagger**: Documentação automática em `/api/docs`.
- **Testes de Integração**: Cobertura com Jest e Supertest para todos os endpoints.
- **Docker**: Imagem e orquestração com docker-compose para MongoDB, PostgreSQL e aplicação.

## Arquitetura

```
src/
├── app.js                # Express app configurada
├── server.js             # Inicialização e conexão de bancos
├── controllers/          # Lógica de negócio (auth, users, vehicles)
├── models/               # Modelos SQL (Sequelize) e NoSQL (Mongoose)
├── routes/               # Definição de rotas com Swagger
├── middlewares/          # JWT auth, error handler
└── swagger.js            # Configuração Swagger/OpenAPI

tests/
├── auth.test.js          # Testes de registro/login
├── user.test.js          # Testes CRUD de usuários
└── nosql.test.js         # Testes CRUD NoSQL (cars, motos, brands)

docker-compose.yml        # Orquestração (app, MongoDB, PostgreSQL)
Dockerfile                # Build da aplicação
.env.example              # Variáveis de ambiente
```

## Como rodar

### Via Docker (recomendado)

```bash
docker compose up --build
```

A aplicação estará em `http://localhost:3000` e a documentação Swagger em `http://localhost:3000/api/docs`.

### Via Node local (desenvolvimento)

```bash
npm install
npm test          # Rodar testes
npm start         # Iniciar servidor
```

## Endpoints

### Autenticação (público)
- `POST /api/auth/register` - Registrar usuário
- `POST /api/auth/login` - Fazer login e obter token JWT

### Usuários (requer token)
- `GET /api/users` - Listar usuários
- `GET /api/users/:id` - Obter usuário
- `POST /api/users` - Criar usuário
- `PUT /api/users/:id` - Atualizar usuário
- `DELETE /api/users/:id` - Deletar usuário

### Veículos NoSQL (requer token)
- `GET /api/cars`, `POST /api/cars`, `GET /api/cars/:id`, `PUT /api/cars/:id`, `DELETE /api/cars/:id`
- `GET /api/motos`, `POST /api/motos`, `GET /api/motos/:id`, `PUT /api/motos/:id`, `DELETE /api/motos/:id`
- `GET /api/brands`, `POST /api/brands`, `GET /api/brands/:id`, `PUT /api/brands/:id`, `DELETE /api/brands/:id`

## Variáveis de Ambiente

Veja `.env.example` para configuração. Principais:

```
JWT_SECRET=supersecretjwtkey
JWT_EXPIRES_IN=1h
MONGO_URI=mongodb://mongo:27017/atividade_p1
POSTGRES_HOST=postgres
POSTGRES_PORT=5432
POSTGRES_DB=atividade_p1
POSTGRES_USER=postgres
POSTGRES_PASSWORD=postgres
PORT=3000
```

## Tecnologias

- **Node.js** com Express
- **MongoDB** (NoSQL) para carros, motos e marcas
- **PostgreSQL** (SQL) para usuários
- **JWT** para autenticação
- **Bcrypt** para hash de senhas
- **Helmet** para segurança HTTP
- **Jest + Supertest** para testes
- **Swagger** para documentação automática
- **Docker + Docker Compose** para containerização

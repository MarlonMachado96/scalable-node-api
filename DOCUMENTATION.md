# Documentação Técnica - Atividade P1

## 1. Arquitetura da Aplicação

A aplicação foi desenvolvida seguindo o padrão MVC (Model-View-Controller) adaptado para uma API REST sem views. A arquitetura divide-se em camadas bem definidas:

- **Controllers**: Recebem requisições, validam dados, chamam serviços e retornam respostas.
- **Models**: Definem a estrutura dos dados (User para SQL, Car/Moto/ClothingBrand para NoSQL).
- **Middlewares**: Tratam autenticação JWT, erros globais e segurança com Helmet.
- **Routes**: Mapeiam endpoints HTTP para controllers com documentação Swagger inline.

## 2. Bancos de Dados e Persistência

A solução implementa dois contextos de persistência distintos:

**PostgreSQL (SQL)**: Utilizado para dados estruturados de usuários com relações bem definidas. Escolhido porque oferece ACID compliance, integridade referencial e é ideal para dados que mudam frequentemente. Integrado via Sequelize ORM para abstração de banco e migrations futuras.

**MongoDB (NoSQL)**: Escolhido para carros, motos e marcas de roupa porque esses dados são mais flexíveis em estrutura e podem ter campos opcionais. Mongoose oferece validação de schema sem o rígido ACID, permitindo escalabilidade horizontal e query rápidas. Em testes, usa-se MongoMemoryServer para não depender de conexão externa.

## 3. Autenticação e Segurança

**JWT (JSON Web Tokens)**: Implementado em dois endpoints:
- `POST /auth/register`: Cria usuário, hash de senha com bcrypt (10 rounds) e retorna dados públicos.
- `POST /auth/login`: Valida credenciais e emite token com expiração de 1 hora.

**Middleware de Autenticação**: Todas as rotas de recursos (vehicles, users) requerem header `Authorization: Bearer <token>`. Token inválido ou expirado retorna 401.

**Segurança HTTP**: Helmet protege contra ataques comuns (XSS, Clickjacking, MIME sniffing). CORS está habilitado para desenvolvimento.

**Hash de Senhas**: Bcrypt com salt automático garante senhas seguras mesmo se banco for comprometido.

## 4. Testes de Integração

Implementados com Jest e Supertest, os testes cobrem:
- Fluxo completo de registro e login (auth.test.js)
- CRUD completo de usuários com JWT (user.test.js)
- CRUD completo de carros, motos e marcas com JWT (nosql.test.js)

Cada teste:
1. Conecta bancos de dados em memória (SQLite + MongoMemoryServer)
2. Autentica um usuário administrativo
3. Testa todas as operações CRUD
4. Valida status HTTP e estrutura de resposta
5. Desconecta bancos após conclusão

Rodar: `npm test` (localmente) ou `npm test` dentro do container.

## 5. Containerização Docker

**Dockerfile**: Build multi-stage otimizado (usa `--omit=dev` para produção).
- Imagem base: `node:20-alpine` (pequena, ~150MB).
- Instala apenas dependências de produção.
- Expõe porta 3000.
- Comando: `node src/server.js`.

**Docker Compose**: Orquestra 3 serviços:
- **app**: Aplicação Node.js (porta 3000).
- **mongo**: MongoDB 7.0 (porta 27018 externamente, 27017 internamente).
- **postgres**: PostgreSQL 16-alpine (porta 5432).

Rede interna `trabalhop1bribri_default` permite comunicação por nome de serviço (ex: `mongodb://mongo:27017`).

## 6. Documentação Swagger/OpenAPI

Swagger é gerado automaticamente via JSDoc nos arquivos de rota:
- `swagger.js` configura especificação OpenAPI 3.0 com segurança Bearer.
- Cada endpoint tem comentário com tags, parâmetros, requestBody e respostas esperadas.
- Acessível em `http://localhost:3000/api/docs`.

## 7. Variáveis de Ambiente

Arquivo `.env.example` documenta todas as variáveis necessárias. Em produção, usar `.env` seguro. Em testes, NODE_ENV=test ativa bancos em memória.

## 8. Tratamento de Erros

Middleware centralizado (errorHandler.js) captura:
- Erros de parsing JSON (400)
- Erros de autenticação (401)
- Recursos não encontrados (404)
- Erro interno (500)

Retorna JSON com mensagem descritiva e status HTTP apropriado.

## 9. Decisões Arquiteturais

1. **Express sobre Fastify**: Mais maduro, comunidade grande, menos overhead de microserviços aqui.
2. **Sequelize sobre TypeORM**: Mais simples para este escopo e migrations automáticas.
3. **Mongoose sobre nativo MongoDB**: Validação de schema e hooks automáticos.
4. **JWT sobre Sessions**: Stateless, escalável, ideal para APIs REST.
5. **Swagger/JSDoc**: Documentação vive com código, reduz dessincronia.

## 10. Como Estender

Para adicionar novos recursos:
1. Criar model em `src/models/` (SQL ou NoSQL).
2. Criar controller em `src/controllers/`.
3. Criar rotas em `src/routes/` com comentários Swagger.
4. Adicionar testes em `tests/novo.test.js`.
5. Rodar `docker compose up --build` ou `npm test`.

## Conclusão

Esta API demonstra boas práticas de desenvolvimento backend: separação de responsabilidades, autenticação segura, testes abrangentes, documentação automática e containerização. É pronta para deploy em produção com pequenos ajustes (usar variáveis .env seguras, HTTPS, rate limiting).

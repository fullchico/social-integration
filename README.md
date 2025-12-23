<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

[circleci-image]: https://img.shields.io/circleci/build/github/nestjs/nest/master?token=abc123def456
[circleci-url]: https://circleci.com/gh/nestjs/nest

  <p align="center">A progressive <a href="http://nodejs.org" target="_blank">Node.js</a> framework for building efficient and scalable server-side applications.</p>
    <p align="center">
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/v/@nestjs/core.svg" alt="NPM Version" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/l/@nestjs/core.svg" alt="Package License" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/dm/@nestjs/common.svg" alt="NPM Downloads" /></a>
<a href="https://circleci.com/gh/nestjs/nest" target="_blank"><img src="https://img.shields.io/circleci/build/github/nestjs/nest/master" alt="CircleCI" /></a>
<a href="https://discord.gg/G7Qnnhy" target="_blank"><img src="https://img.shields.io/badge/discord-online-brightgreen.svg" alt="Discord"/></a>
<a href="https://opencollective.com/nest#backer" target="_blank"><img src="https://opencollective.com/nest/backers/badge.svg" alt="Backers on Open Collective" /></a>
<a href="https://opencollective.com/nest#sponsor" target="_blank"><img src="https://opencollective.com/nest/sponsors/badge.svg" alt="Sponsors on Open Collective" /></a>
  <a href="https://paypal.me/kamilmysliwiec" target="_blank"><img src="https://img.shields.io/badge/Donate-PayPal-ff3f59.svg" alt="Donate us"/></a>
    <a href="https://opencollective.com/nest#sponsor"  target="_blank"><img src="https://img.shields.io/badge/Support%20us-Open%20Collective-41B883.svg" alt="Support us"></a>
  <a href="https://twitter.com/nestframework" target="_blank"><img src="https://img.shields.io/twitter/follow/nestframework.svg?style=social&label=Follow" alt="Follow us on Twitter"></a>
</p>
  <!--[![Backers on Open Collective](https://opencollective.com/nest/backers/badge.svg)](https://opencollective.com/nest#backer)
  [![Sponsors on Open Collective](https://opencollective.com/nest/sponsors/badge.svg)](https://opencollective.com/nest#sponsor)-->

## Description

API de integração com redes sociais. Atualmente suporta integração com Instagram Business (Meta API) para obter dados de perfis de criadores de conteúdo profissionais.

## Project setup

```bash
$ npm install
```

## Configuração de Variáveis de Ambiente

Copie o arquivo `.env.example` para `.env` e configure as seguintes variáveis:

```env
# Application Configuration
PORT=3000
HOST=0.0.0.0

# Meta (Facebook) API Configuration
META_ACCESS_TOKEN=seu_token_de_acesso_da_meta
IG_BUSINESS_ACCOUNT_ID=seu_id_de_conta_business_do_instagram
META_API_VERSION=v24.0
```

### Variáveis de Configuração:

**Aplicação:**
- **PORT** (opcional): Porta em que o servidor vai rodar (padrão: 3000)
- **HOST** (opcional): Host/interface de rede (padrão: 0.0.0.0 - aceita conexões de qualquer origem)

**Meta API:**
1. **META_ACCESS_TOKEN**: Token de acesso da Meta API (Facebook/Instagram)
   - Acesse [Meta for Developers](https://developers.facebook.com/)
   - Crie um app ou use um existente
   - Gere um token de acesso com permissões para `instagram_basic` e `instagram_manage_insights`

2. **IG_BUSINESS_ACCOUNT_ID**: ID da sua conta Instagram Business
   - Pode ser obtido através da Graph API Explorer
   - Ou consultando a documentação da Meta sobre [Business Discovery](https://developers.facebook.com/docs/instagram-api/reference/ig-user/business_discovery)

3. **META_API_VERSION** (opcional): Versão da API da Meta (padrão: v24.0)

## Compile and run the project

### Executar localmente (sem Docker)

```bash
# development
$ npm run start

# watch mode
$ npm run start:dev

# production mode
$ npm run start:prod
```

### Executar com Docker

#### Produção

```bash
# Build e executar
$ docker-compose up -d

# Ver logs
$ docker-compose logs -f

# Parar
$ docker-compose down
```

#### Desenvolvimento (com hot-reload)

```bash
# Build e executar em modo dev
$ docker-compose -f docker-compose.dev.yml up

# Parar
$ docker-compose -f docker-compose.dev.yml down
```

#### Build manual da imagem

```bash
# Build da imagem
$ docker build -t social-integration-api .

# Executar container
$ docker run -p 3000:3000 --env-file .env social-integration-api
```

## Documentação da API (Swagger)

Após iniciar o servidor, a documentação interativa da API estará disponível em:

```
http://localhost:3000/api
```

O Swagger fornece:
- Documentação completa de todos os endpoints
- Schemas de request e response
- Interface interativa para testar os endpoints
- Exemplos de uso para cada endpoint

## Endpoints Disponíveis

### Instagram Business API

#### GET /instagram/profile

Obtém informações de perfil de um criador de conteúdo do Instagram.

**Query Parameters:**
- `username` (obrigatório): Nome de usuário do Instagram (sem @)
- `limit` (opcional): Número de posts a retornar (padrão: 15, máximo: 100)

**Exemplo de requisição:**
```bash
curl "http://localhost:3000/instagram/profile?username=cristiano&limit=15"
```

**Exemplo de resposta:**
```json
{
  "username": "cristiano",
  "name": "Cristiano Ronaldo",
  "biography": "Biografia do perfil...",
  "followers_count": 1000000,
  "follows_count": 500,
  "media_count": 5000,
  "profile_picture_url": "https://...",
  "media": [
    {
      "id": "123456789",
      "caption": "Legenda do post",
      "media_type": "IMAGE",
      "media_url": "https://...",
      "permalink": "https://www.instagram.com/p/...",
      "like_count": 50000,
      "comments_count": 1000,
      "timestamp": "2025-01-01T12:00:00+0000"
    }
  ]
}
```

## Estrutura do Projeto

```
src/
├── instagram/
│   ├── dto/                          # Data Transfer Objects
│   │   ├── get-profile.dto.ts       # DTO para validação de entrada
│   │   ├── instagram-media.dto.ts   # DTO para mídia do Instagram
│   │   └── instagram-profile.dto.ts # DTO para perfil do Instagram
│   ├── interfaces/                   # Interfaces TypeScript
│   │   └── meta-api-response.interface.ts
│   ├── utils/                        # Utilitários
│   │   └── meta-graph-api.util.ts   # Cliente GraphQL para Meta API
│   ├── instagram.controller.ts       # Controller com endpoints REST
│   ├── instagram.service.ts          # Lógica de negócio
│   └── instagram.module.ts           # Módulo NestJS
└── app.module.ts                     # Módulo raiz
```

## Docker

### Características da Imagem Docker

- **Multi-stage build**: Otimização de tamanho da imagem
- **Alpine Linux**: Imagem base leve (~50MB final)
- **Non-root user**: Execução segura como usuário `nestjs`
- **Health check**: Monitoramento automático da saúde do container
- **Production-ready**: Apenas dependências de produção

### Arquivos Docker

- `Dockerfile`: Imagem de produção otimizada
- `docker-compose.yml`: Orquestração para produção
- `docker-compose.dev.yml`: Ambiente de desenvolvimento com hot-reload
- `.dockerignore`: Arquivos excluídos do build

### Variáveis de Ambiente no Docker

Todas as variáveis do `.env` são automaticamente carregadas no container:
- `PORT`: Porta interna do container (padrão: 3000)
- `HOST`: Interface de rede (padrão: 0.0.0.0)
- `META_ACCESS_TOKEN`: Token da Meta API
- `IG_BUSINESS_ACCOUNT_ID`: ID da conta Instagram Business
- `META_API_VERSION`: Versão da API

### Health Check

O container possui health check configurado que verifica:
- Intervalo: 30 segundos
- Timeout: 3 segundos
- Período de inicialização: 40 segundos
- Retries: 3 tentativas

## Run tests

```bash
# unit tests
$ npm run test

# e2e tests
$ npm run test:e2e

# test coverage
$ npm run test:cov
```

## Deployment

When you're ready to deploy your NestJS application to production, there are some key steps you can take to ensure it runs as efficiently as possible. Check out the [deployment documentation](https://docs.nestjs.com/deployment) for more information.

If you are looking for a cloud-based platform to deploy your NestJS application, check out [Mau](https://mau.nestjs.com), our official platform for deploying NestJS applications on AWS. Mau makes deployment straightforward and fast, requiring just a few simple steps:

```bash
$ npm install -g @nestjs/mau
$ mau deploy
```

With Mau, you can deploy your application in just a few clicks, allowing you to focus on building features rather than managing infrastructure.

## Resources

Check out a few resources that may come in handy when working with NestJS:

- Visit the [NestJS Documentation](https://docs.nestjs.com) to learn more about the framework.
- For questions and support, please visit our [Discord channel](https://discord.gg/G7Qnnhy).
- To dive deeper and get more hands-on experience, check out our official video [courses](https://courses.nestjs.com/).
- Deploy your application to AWS with the help of [NestJS Mau](https://mau.nestjs.com) in just a few clicks.
- Visualize your application graph and interact with the NestJS application in real-time using [NestJS Devtools](https://devtools.nestjs.com).
- Need help with your project (part-time to full-time)? Check out our official [enterprise support](https://enterprise.nestjs.com).
- To stay in the loop and get updates, follow us on [X](https://x.com/nestframework) and [LinkedIn](https://linkedin.com/company/nestjs).
- Looking for a job, or have a job to offer? Check out our official [Jobs board](https://jobs.nestjs.com).

## Support

Nest is an MIT-licensed open source project. It can grow thanks to the sponsors and support by the amazing backers. If you'd like to join them, please [read more here](https://docs.nestjs.com/support).

## Stay in touch

- Author - [Kamil Myśliwiec](https://twitter.com/kammysliwiec)
- Website - [https://nestjs.com](https://nestjs.com/)
- Twitter - [@nestframework](https://twitter.com/nestframework)

## License

Nest is [MIT licensed](https://github.com/nestjs/nest/blob/master/LICENSE).

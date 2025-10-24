<div style="display: flex; align-items: center;">
  <h1 style="margin: 0; padding-right: 15px; border-bottom: none;">Api Nest</h1>
  <a href="http://nestjs.com/" target="blank">
    <img src="https://nestjs.com/img/logo-small.svg" width="40" alt="Nest Logo" />
  </a>
</div>

<hr>

Este repositório é um projeto de estudo focado em construir uma API RESTful robusta e escalável utilizando NestJS e Prisma ORM.

O objetivo principal é aplicar e aprofundar o conhecimento nos principais building blocks do NestJS, criando uma base sólida.

### 🛠️ Tecnologias Utilizadas

![NestJS](https://img.shields.io/badge/Nest.js-E0234E?style=for-the-badge&logo=nestjs&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-2D3748?style=for-the-badge&logo=prisma&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-005C84?style=for-the-badge&logo=mysql&logoColor=white)

### 🚀 Funcionalidades Atuais

Nesta primeira fase do projeto, o foco foi a construção de um CRUD de Usuários e a implementação dos seguintes conceitos do NestJS:

- Controllers e Services (seguindo a arquitetura modular).
- Prisma ORM (para a camada de persistência de dados com MySQL).
- DTOs (Data Transfer Objects) com class-validator para validação de dados de entrada.
- Middlewares (usado para verificar a validade de parâmetros de rota, como o ID).
- Interceptors (usado para log de requisições e monitoramento de performance).
- Custom Decorators (criação do @ParamId() para otimizar a captura e validação de parâmetros de rota).

### 💻 Como rodar o projeto

Siga os passos abaixo para rodar a aplicação localmente.

Pré-requisitos

- Node.js (v16 ou superior)
- NPM ou Yarn
- Um banco de dados (ex: PostgreSQL, MySQL ou Docker)

**1. Clone o repositório:**

```bash
git clone https://github.com/matheuslpiresm/api-nest
```

**2. Navegue até o diretório do projeto:**

```bash
cd api-nest
```

**3. Instalar as Dependências:**

```bash
npm install
```

**4. Configurar o Ambiente:**

- Renomeie o arquivo .env.example para .env.

- Preencha o arquivo .env com a sua string de conexão do banco de dados (ex: PostgreSQL, MySQL ou SQLite).

**Exemplo de .env com MySql**

```bash
DATABASE_URL="mysql://root:root@localhost:3306/api"
```

**5. Rodar as Migrações do Prisma:**

**Este comando irá criar ou atualizar as tabelas no seu banco de dados**

```bash
$ npx prisma migrate dev
```

**6. Iniciar a Aplicação:**

**Modo de desenvolvimento (com watch)**

```bash
$ npm run start:dev
```

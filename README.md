# Dashboard Fullstack com Next.js, JWT e PostgreSQL

Aplicação fullstack construída com Next.js 16, React 19, Prisma e PostgreSQL.
Oferece API REST, autenticação segura via cookies `httpOnly`, painel administrativo pronto para evoluir e cadastro de usuários.

## O que foi feito

- Projeto preparado e enviado para GitHub
- Login e registro com validação de dados na API
- Autenticação segura usando JWT em cookies `httpOnly`
- Painel administrativo protegido para usuários `ADMIN`
- Dashboard com estatísticas e lista de usuários
- Logout disponível na tela administrativa
- Seed para criar usuário administrador padrão
- Projeto compilado com sucesso para deploy

## Tecnologias

- Next.js 16
- React 19
- TypeScript
- Prisma 7
- PostgreSQL
- `jose` para JWT
- `bcryptjs` para hash de senhas
- Tailwind CSS (via Next.js)

## Como rodar localmente

1. Instale as dependências:

```bash
npm install
```

2. Configure as variáveis de ambiente em `.env`:

```env
DATABASE_URL="postgres://USER:PASSWORD@HOST:PORT/DATABASE"
JWT_ACCESS_SECRET="sua-chave-de-acesso-com-no-minimo-32-caracteres"
JWT_REFRESH_SECRET="sua-chave-de-refresh-com-no-minimo-32-caracteres"
JWT_ACCESS_EXPIRES_IN="15m"
JWT_REFRESH_EXPIRES_IN="7d"
ADMIN_EMAIL="admin@example.com"
ADMIN_PASSWORD="Admin@123456"
ADMIN_NAME="Administrador"
```

3. Inicie um banco de dados PostgreSQL local ou remoto.

4. Gere o cliente Prisma:

```bash
npm run db:generate
```

5. Sincronize o banco com o schema Prisma:

```bash
npm run db:push
```

6. Execute o seed para criar o administrador padrão:

```bash
npm run db:seed
```

7. Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

8. Abra no navegador:

```text
http://localhost:3000
```

## Credenciais de administrador

- E-mail: `admin@example.com`
- Senha: `Admin@123456`

> Se você alterar `ADMIN_EMAIL` e `ADMIN_PASSWORD` no `.env`, o seed usará esses valores.

## Estrutura principal do projeto

- `src/app` — páginas e layouts do Next.js
- `src/app/api` — rotas da API de autenticação e usuários
- `src/components` — componentes de interface e painel admin
- `src/lib` — lógica de autenticação, validação e banco de dados
- `prisma/schema.prisma` — modelo do banco de dados
- `prisma/seed.ts` — seed para criar admin

## Pronto para deploy

O projeto já foi compilado com sucesso com:

```bash
npm run build
```

### Deploy no Vercel

Se você estiver usando Vercel, é obrigatório definir estas variáveis de ambiente no dashboard do projeto:

- `DATABASE_URL`
- `JWT_ACCESS_SECRET`
- `JWT_REFRESH_SECRET`
- `JWT_ACCESS_EXPIRES_IN`
- `JWT_REFRESH_EXPIRES_IN`
- `ADMIN_EMAIL`
- `ADMIN_PASSWORD`
- `ADMIN_NAME`

O erro `DATABASE_URL is not set` acontece porque o Vercel não encontrou a variável `DATABASE_URL` no ambiente de produção.

No Vercel, você deve adicionar essa variável em `Settings > Environment Variables` para os ambientes:
- `Production`
- `Preview`
- `Development` (opcional, se usar deploy preview)

Também é importante lembrar:
- o arquivo `.env` **não é enviado** para o Vercel
- a variável deve estar presente tanto no build quanto no runtime

### Deploy automático com GitHub Actions

O workflow em `.github/workflows/vercel-deploy.yml` faz deploy automático para o Vercel quando há push na branch `master`.

Para ativar esse fluxo, configure estes segredos no GitHub do repositório (`Settings > Secrets and variables > Actions`):

- `VERCEL_TOKEN` — token pessoal do Vercel
- `VERCEL_ORG_ID` — ID da organização ou equipe no Vercel
- `VERCEL_PROJECT_ID` — ID do projeto no Vercel

Em seguida, certifique-se de ter criado o projeto no Vercel e configurado as variáveis de ambiente do projeto:

- `DATABASE_URL`
- `JWT_ACCESS_SECRET`
- `JWT_REFRESH_SECRET`
- `JWT_ACCESS_EXPIRES_IN`
- `JWT_REFRESH_EXPIRES_IN`
- `ADMIN_EMAIL`
- `ADMIN_PASSWORD`
- `ADMIN_NAME`

> O GitHub Action faz apenas o deploy para o Vercel. As variáveis de ambiente de produção continuam sendo definidas no painel do Vercel.

## Observações

- Não compartilhe arquivos `.env` em repositórios públicos.
- Cookies `httpOnly` só funcionam corretamente em produção com HTTPS quando `NODE_ENV=production`.
- O painel administrativo só é acessível a usuários com papel `ADMIN`.

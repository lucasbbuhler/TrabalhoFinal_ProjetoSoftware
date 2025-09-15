# Como executar

## Backend

Dentro da pasta **backend**:

**Instalar dependências**

```bash
npm install
```

**Criar o banco (schema + seed)**

> Requer **PostgreSQL** instalado e `psql` no PATH. Usa as credenciais do `.env`.
> Se o banco `biblioteca` não existir, crie uma vez:
> `psql -U postgres -h localhost -p 5432 -c "CREATE DATABASE biblioteca;"`

```bash
npm run db:setup
```

**Rodar**

```bash
npm start
```

> A API sobe (por padrão) em `http://localhost:3000`.

---

## Frontend

Dentro da pasta **frontend**:

```bash
npm install
npm run dev
```

---

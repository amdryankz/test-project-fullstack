# Test Project

Next.js + Prisma application for managing assessment applications.

## Prerequisites

- Node.js 18+
- npm or pnpm
- PostgreSQL

## Environment Variables

Create a `.env` file at the project root and set at least:

```
DATABASE_URL="postgresql://user:password@localhost:5432/dbname"
SECRET_KEY="a_secure_jwt_secret"
NODE_ENV=development
```

Adjust values to your environment.

## Install

Using npm:

```bash
npm install
```

Or pnpm:

```bash
pnpm install
```

## Database - Migrate & Seed

Run migrations and seed the database:

```bash
npx prisma migrate dev

npx prisma generate

npx prisma db seed
```

If your project has a different seed command, run that instead.

## Development

Start the Next.js development server:

```bash
npm run dev
# or
pnpm dev
```

Open http://localhost:3000

## Build / Production

```bash
npm run build
npm run start
```

## Authentication Notes

- The login endpoint returns a JWT token. The client UI stores the token in `localStorage` and some API calls also rely on cookies.
- Client requests in the UI use `fetch(..., { credentials: 'include' })` so cookies will be sent when present.
- The logout endpoint clears the `token` cookie on the server; the client should also remove the token from `localStorage` after logout.

## API Documentation

Base URL: `http://localhost:3000`

All endpoints accept and return JSON unless noted.

### Auth

- POST `/api/auth/register`

  - Body: `{ "email": "user@example.com", "password": "secret" }`
  - Response: `{ data: { id, email, ... } }` (password excluded)

- POST `/api/auth/login`

  - Body: `{ "email": "user@example.com", "password": "secret" }`
  - Response: `{ token: "<jwt>" }`
  - Client behavior: store token locally (e.g. `localStorage.setItem('token', token)`)

- POST `/api/auth/logout`

  - Removes server-side `token` cookie (if set).
  - Response: `{ message: "Logout successful" }`
  - Example (curl):
    ```bash
    curl -X POST -b cookies.txt http://localhost:3000/api/auth/logout
    ```

### Groups

- GET `/api/group`
  - Returns groups with nested `groupItems` and `groupItemOptions`.

### Applications

- GET `/api/application?page=1&limit=10`

  - Query params: `page` (default 1), `limit` (default 10)
  - Response:
    ```json
    {
      "data": [
        /* array of applications */
      ],
      "pagination": { "page": 1, "limit": 10, "total": 123, "totalPages": 13 }
    }
    ```

- POST `/api/application`

  - Create a new application.
  - Body (required fields):
    ```json
    {
      "name": "John Doe",
      "birthPlace": "City",
      "birthDate": "2026-01-07",
      "gender": "LAKI_LAKI",
      "postCode": 12345,
      "address": "Address here",
      "optionIds": [1, 2, 3]
    }
    ```
  - Response: `{ data: <created application object> }`

- GET `/api/application/{id}`

  - Returns a single application including `applicationInformations` (selected option ids and related metadata).

- PUT `/api/application/{id}`

  - Update application. Use the same body shape as POST. The server replaces previous option selections with the provided `optionIds`.

- DELETE `/api/application/{id}`

  - Soft-deletes the application (sets `isDeleted: true`).

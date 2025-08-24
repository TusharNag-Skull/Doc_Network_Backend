## DocNetwork

Professional networking platform for doctors. Stack: Next.js (frontend), Node.js + Express (backend), PostgreSQL (DB), Sequelize (ORM), JWT auth, TailwindCSS.

### Monorepo Structure

```
Doc_Network/
  backend/
  frontend/
  docker-compose.yml
  README.md
```

### Quick Start (Docker)

1. Create environment files based on the examples:
   - `backend/.env` (copy from `backend/.env.example`)
2. Build and run services:
   - `docker compose up --build`

Backend runs on `http://localhost:4000`.

### Tech

- Frontend: Next.js + TailwindCSS
- Backend: Node.js + Express, Sequelize ORM
- DB: PostgreSQL
- Security: JWT, bcrypt, helmet, CORS, rate limiting, input validation (express-validator)

### Scripts (Local Dev without Docker)

Backend:

```
cd backend
npm install
npm run dev
```

### Environments

Backend `.env` variables:

```
NODE_ENV=development
PORT=4000

DB_HOST=localhost
DB_PORT=5432
DB_NAME=docnetwork
DB_USER=docnet
DB_PASSWORD=docnet

JWT_SECRET=change_me
JWT_EXPIRES_IN=7d

CORS_ORIGIN=http://localhost:3000
RATE_LIMIT_WINDOW_MS=60000
RATE_LIMIT_MAX=100
UPLOAD_DIR=/app/uploads
```

### Licensing & Verification

License uploads are stored on disk in `uploads/` by default. Plan to migrate to S3 or another object store for production.



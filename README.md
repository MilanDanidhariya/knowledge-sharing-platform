## Knowledge Sharing Platform

A full-stack app where users can sign up, create/manage knowledge articles, comment, and view AI-generated summaries via Google Gemini.

### Tech
- Backend: Express.js, MongoDB (Mongoose), JWT auth via HTTP-only cookies
- Frontend: Next.js + React + Bootstrap
- AI: Google Gemini (`@google/generative-ai`)
- Docker: Dockerfiles + Docker Compose

### Monorepo Structure
```
/backend
/frontend
docker-compose.yml
```

### Environment
Create `backend/.env` based on the example:
```
PORT=4000
MONGO_URI=mongodb://mongo:27017/knowledge_db
JWT_SECRET=supersecretjwtkey_change_me
GEMINI_API_KEY=your_gemini_api_key_here
CLIENT_ORIGIN=http://localhost:3000
```

### Run with Docker
```
docker-compose up --build
```
Apps:
- Frontend: http://localhost:3000
- Backend: http://localhost:4000
- MongoDB: mongodb://localhost:27017

### Local (without Docker)
Backend:
```
cd backend
npm install
cp .env.example .env  # edit values
npm run dev
```

Frontend:
```
cd frontend
npm install
npm run dev
```

### Seeding
```
cd backend
npm run seed
```
Sample users:
- Admin: admin@example.com / Admin@12345
- User: user@example.com / User@12345

### API Endpoints
- POST `/auth/signup` { email, password, name }
- POST `/auth/login` { email, password }
- GET `/auth/me`
- POST `/auth/logout`
- GET `/articles`
- GET `/articles/:id`
- POST `/articles`
- PUT `/articles/:id` (pushes previous version to `revisions[]`)
- DELETE `/articles/:id`
- POST `/articles/:id/summary` (caches in `summary`)
- GET `/comments?articleId=...`
- POST `/comments` { content, articleId }
- DELETE `/comments/:id`

### Notes
- Cookies are HTTP-only with SameSite=Lax. Set `NODE_ENV=production` to enable `secure` in cookies.
- Ensure `GEMINI_API_KEY` is set for summaries. If absent, summary endpoint will fail.



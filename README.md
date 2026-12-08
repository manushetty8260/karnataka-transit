# Karnataka Transit

Phase 1 monorepo for a Karnataka-wide bus transportation platform.

## Structure

- `frontend/`: React, Vite, TypeScript and Tailwind interface.
- `backend/`: FastAPI, SQLAlchemy, Pydantic and PostgreSQL-ready API.

## Windows setup

Prerequisites:

- Node.js 20 or newer
- Python 3.11
- PostgreSQL 15 or newer for persistent data

### Backend

```powershell
cd backend
py -3.11 -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
Copy-Item .env.example .env
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

API documentation: `http://localhost:8000/docs`

### Frontend

Open a second terminal:

```powershell
cd frontend
npm install
npm run dev
```

Frontend: `http://localhost:5173`

## Phase 1 behavior

- The frontend provides a responsive bus search shell.
- The API provides health and clearly labeled sample data endpoints.
- No official bus number, route, fare, timetable or GPS position is generated.
- Live tracking explicitly reports unavailable until authorized GPS data is connected.

## PostgreSQL

Set `DATABASE_URL` in `backend/.env`, for example:

```text
DATABASE_URL=postgresql+psycopg://transit_user:password@localhost:5432/karnataka_transit
```

The SQLite fallback is for local development only.

## Phase 2

- District, location and bus-stop search endpoints.
- Government/private operator directory endpoints with filtering.
- Route detail and timetable responses remain unavailable until verified sources are connected.
- SQLAlchemy models cover bus stops, ordered route stops, schedules and fare stages.
- All directory records in the UI are labeled as `SAMPLE`.

## Deployment

The repository includes production containers and a Render blueprint:

- `backend/Dockerfile`: FastAPI production image.
- `frontend/Dockerfile`: Vite build served by Nginx with `/api` reverse proxy.
- `docker-compose.yml`: local production-style stack with PostgreSQL.
- `render.yaml`: Render API, web frontend and PostgreSQL blueprint.

### Render

1. Push this repository to GitHub.
2. In Render, choose **New > Blueprint** and select the repository.
3. Review the generated PostgreSQL database and secrets.
4. Confirm both Render service names match `karnataka-transit-api` and `karnataka-transit` in `render.yaml`.
5. Deploy the blueprint.

Render deployment requires an account and GitHub authorization. This workspace cannot authenticate to your account or provide database credentials.

### Docker Compose

Docker is not installed in the current Windows environment. On a Windows machine with Docker Desktop:

```powershell
Copy-Item .env.example .env
docker compose up --build -d
```

Open `http://localhost`. The API is available through `http://localhost/api/health`.

## Validation

```powershell
cd frontend
npm run build

cd ..\backend
pytest -q
```

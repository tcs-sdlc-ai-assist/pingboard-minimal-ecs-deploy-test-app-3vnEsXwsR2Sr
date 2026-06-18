# PingBoard

Minimal fullstack web application for validating AWS ECS Express deployment. Express backend + React frontend in a monorepo, single-container deployment.

## Project Structure

```
pingboard/
├── .gitignore
├── .env.example
├── Dockerfile
├── README.md
├── backend/
│   ├── package.json
│   └── server.js
└── frontend/
    ├── package.json
    ├── index.html
    ├── vite.config.js
    └── src/
        ├── main.jsx
        └── App.jsx
```

## API Endpoints

- **GET** `/health` → `200` `{ "status": "ok" }`
- **GET** `/api/messages` → `200` array of messages (newest first)
- **POST** `/api/messages` → `201` created message or `400` error

## Local Development

### Backend

```bash
cd backend && npm install && npm start
```

### Frontend (dev server with proxy)

```bash
cd frontend && npm install && npm run dev
```

## Docker Build & Run

```bash
docker build -t pingboard .
docker run -p 80:80 pingboard
```

## Environment Variables

| Variable | Description              | Default |
| -------- | ------------------------ | ------- |
| `PORT`   | Server port              | `80`    |

## License

Private and proprietary.

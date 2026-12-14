# Meter Room

Meter Room is a web-based application for managing building utility meters and their readings.

The project aims to make it easier to follow electricity and water consumption and keep meter records organized.

## Technologies Used

- React
- Vite
- Node.js
- Express.js
- PostgreSQL
- Prisma ORM
- Docker

## Current Features

- View buildings and their meters.
- Add and manage meter information.
- Record meter readings.
- View previous readings.
- Store the reading period, value, unit and source.
- Display dashboard statistics.
- Connect the frontend to the backend API.
- Validate reading data before saving it.

## Important Data Rule

A missing meter reading should not be treated as zero.

A value of `0` is a valid reading, while a missing reading means that no measurement has been entered for that period.

## Project Structure

```text
meter-room/
├── backend/
│   ├── prisma/
│   ├── docker-compose.yml
│   ├── index.js
│   └── package.json
├── frontend/
│   ├── src/
│   └── package.json
├── .gitignore
└── README.md
```

## Running the Project

### 1. Start the Database

Run this command from the main project folder:

```bash
docker compose --env-file .env -f backend/docker-compose.yml up -d
```

### 2. Start the Backend

Open a terminal and run:

```bash
cd backend
npm install
npx prisma generate
node index.js
```

Backend address: http://localhost:3000

### 3. Start the Frontend

Open another terminal and run:

```bash
cd frontend
npm install
npm run dev
```

Frontend address: http://localhost:5173

## Notes

The project is still under development. Some features are planned for future improvements.

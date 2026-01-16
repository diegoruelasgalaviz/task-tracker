# Task Tracker


## Setup


### Start postgres
### Check it's running
### Create database and run schema


### 1. Database
```bash

docker-compose up postgres -d


docker ps


psql -h localhost -p 4028 -U postgres -d interv < backend/src/db/schema.sql
```

### 2. Install & Run (Front and Back end)
```bash

cd backend
npm install
cp env.example .env  # edit if needed or create .env by hand
npm run dev


cd frontend
npm install
npm run dev
```

### 3. Access
- Frontend: http://localhost:3000
- Backend: http://localhost:3001

any inquiery to diego.ruelazz@gmail.com or diego.ruelas@live.com
FacturadorOL - Final package

Quick start (Docker):
  docker-compose up --build

Services:
 - Frontend served by nginx on host port 3000 (open http://localhost:3000)
 - Backend Spring Boot on host port 8080
 - Postgres on host port 5432

Initial credentials:
  username: admin
  password: admin123

Notes:
 - Change app.jwt.secret in backend/src/main/resources/application.properties for production
 - Frontend dev: cd frontend && npm install && npm run dev
 - Backend dev: cd backend && mvn spring-boot:run

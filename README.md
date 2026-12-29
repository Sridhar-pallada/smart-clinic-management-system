# Smart Clinic Management System

MCA capstone project: a role-based clinic application for administrators, doctors and patients.

## Stack
- Java 17, Spring Boot 3.3.5, Maven
- Spring Data JPA, Hibernate, MySQL
- REST API, JWT-ready security foundation
- HTML, CSS, JavaScript frontend
- Docker and GitHub Actions

## Current implementation status
This repository is the initial project foundation. It includes the domain model, MySQL schema, starter REST APIs, UI portal shells, Docker configuration, CI workflow and assignment evidence checklist. Before submission, run the application locally, complete the remaining authentication/authorization and workflow tests, and replace all evidence placeholders with genuine outputs from your environment.

## Run backend
1. Install JDK 17 and Maven.
2. Create a MySQL database using `database/schema.sql`.
3. Set environment variables (never commit secrets):
   - `DB_URL=jdbc:mysql://localhost:3306/smart_clinic`
   - `DB_USERNAME=your_mysql_user`
   - `DB_PASSWORD=your_mysql_password`
   - `JWT_SECRET=replace_with_a_long_random_secret_at_least_32_bytes`
4. From `backend/`, run `mvn spring-boot:run`.
5. API base URL: `http://localhost:8080/api`.

## Run frontend
Open `frontend/index.html` with a local web server. The pages are starter UI shells; connect them to the API as the backend endpoints are completed.

## Important
Do not submit sample JSON as execution output. Run the SQL/cURL commands and capture the real output. Do not publish real patient data; use synthetic test records only.

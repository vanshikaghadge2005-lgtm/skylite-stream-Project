# StyleStream – Online Shopping Application 

## Project Overview
StyleStream is an online shopping web application developed as a project.
The backend of the project is built using Spring Boot and provides REST APIs to manage product data.
The frontend consumes these APIs to display products in an online shopping interface.

## Technologies Used
- Backend: Java, Spring Boot, Spring Data JPA, REST API
- Frontend: HTML, CSS, JavaScript
- Database: MySQL
- Build Tool: Postman

## Project Features
- Display list of products
- Fetch product details from backend APIs
- RESTful API implementation using Spring Boot
- MySQL database integration
- Clean layered architecture (Controller, Service, Repository, Entity)

## Backend Architecture
- Controller Layer: Handles HTTP requests and responses
- Service Layer: Contains business logic
- Repository Layer: Handles database operations using JPA
- Entity Layer: Maps Java classes with database tables

## Database Details
- Database Name: stylestream
- Table Used: products
- Database script is provided in the database folder as stylestream.sql

## Project Structure
- backend/
  - controller/
  - service/
  - repository/
  - entity/
  - application.properties
  - pom.xml
- frontend/
  - UI files (HTML, CSS, JS)
- database/
  - stylestream.sql
- images/
  - product images

## How to Run the Project
1. Import the backend project as a Maven project in Eclipse or IntelliJ
2. Configure database credentials in application.properties
3. Create the database using stylestream.sql file
4. Run the Spring Boot application
5. Open frontend files in a browser to view the application

## Challenges Faced
- Backend and database configuration
- Connecting frontend with backend APIs
- MySQL setup and database handling


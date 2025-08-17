# Superhero Management App

A simple web application for managing superheroes. You can add, edit, delete, and view superheroes with their images.

## What it does

- Add new superheroes with multiple images
- View all superheroes with pagination
- Edit existing superhero information
- Delete superheroes
- Upload and manage images

## Tech Stack

- **Backend**: NestJS with TypeScript
- **Frontend**: Next.js with TypeScript
- **Database**: PostgreSQL
- **Containerization**: Docker

## How to run

Make sure you have Docker Desktop installed and running.

1. Clone this repository
2. Navigate to the project folder
3. Run the application:

```bash
docker-compose up --build
```

## Access the app

- **Frontend**: http://localhost:3002
- **API**: http://localhost:3001/api/heroes

## Ports

- Frontend: 3002
- Backend API: 3001
- Database: 5433 (changed from 5432 to avoid conflicts with local PostgreSQL)

## Data persistence

Data is automatically saved and will persist between restarts. The database uses Docker volumes, so superheroes won't disappear when you restart the application.

Images are stored in the `api/uploads` folder and are also persistent.

## Assumptions

- For simplicity, images are stored in a local `uploads/` folder instead of a cloud storage (e.g., AWS S3).  
- The first uploaded image in the `images` array is considered the "main" one and is displayed in the superhero list.  
- Pagination is fixed to 5 superheroes per page, users cannot change the limit.  
- Authentication/authorization is not implemented since it was not required by the task.  
- Unit tests cover only the core business logic, not the entire project.  

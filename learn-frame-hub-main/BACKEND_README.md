# Learn Frame Hub - Backend Setup

## Overview
This backend provides a complete API for the Learn Frame Hub learning management system with the following features:

- **User Authentication** (register/login)
- **Course Management** (CRUD operations)
- **Progress Tracking** (lesson completion, watch time)
- **Notes System** (timestamped video notes)
- **Reviews & Ratings** (course feedback)

## Quick Start

### 1. Install MongoDB
Download and install MongoDB Community Edition:
- Windows: https://www.mongodb.com/try/download/community
- Start MongoDB service after installation

### 2. Install Dependencies
```bash
npm install
```

### 3. Start the Backend Server
```bash
npm run server
```
Server will run on http://localhost:5000

### 4. Start the Frontend
```bash
npm run dev
```
Frontend will run on http://localhost:5173

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login

### Courses
- `GET /api/courses` - Get all courses
- `GET /api/courses/:id` - Get course by ID
- `POST /api/courses` - Create new course

### Progress
- `GET /api/progress/:userId` - Get user progress
- `POST /api/progress` - Update lesson progress
- `PUT /api/progress/:id/complete` - Mark lesson complete

### Notes
- `GET /api/notes/:userId/:courseId` - Get course notes
- `POST /api/notes` - Create note
- `PUT /api/notes/:id` - Update note
- `DELETE /api/notes/:id` - Delete note

### Reviews
- `GET /api/reviews/:courseId` - Get course reviews
- `POST /api/reviews` - Create review

## Database Schema

### Users
- email, password, name, createdAt

### Courses
- id, title, description, thumbnail, youtubeUrl, duration, students, rating, category, level, lessons[]

### Progress
- userId, courseId, lessonId, progress, completed, watchTime, totalTime

### Notes
- userId, courseId, lessonId, content, timestamp, createdAt, updatedAt

### Reviews
- userId, courseId, rating, comment, createdAt

## Features Implemented

✅ **Complete CRUD Operations** for all entities
✅ **MongoDB Integration** with Mongoose ODM
✅ **RESTful API Design** with proper HTTP methods
✅ **Data Validation** and error handling
✅ **Sample Data Initialization** for testing
✅ **CORS Support** for frontend integration

## Usage Notes

- The backend automatically initializes with sample course data
- All endpoints return JSON responses
- Error handling includes proper HTTP status codes
- MongoDB connection uses local database (learn-frame-hub)
- No authentication middleware implemented (add JWT for production)

## Production Considerations

For production deployment, consider adding:
- JWT authentication middleware
- Input validation with Joi/Yup
- Rate limiting
- Environment variables for configuration
- Database connection pooling
- Logging middleware
- API documentation with Swagger
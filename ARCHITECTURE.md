# Learning Path Generator - Architecture & Codebase Guide

## 1. Overview
The **AI Learning Path Generator** is a full-stack web application designed to help users generate personalized learning curriculums based on their goals, experience levels, available time, and learning styles. The platform uses Google's Gemini AI to dynamically create comprehensive, phase-by-phase learning paths with actionable resources and milestones.

## 2. Technology Stack

### Frontend
* **Core Framework:** React 18+ powered by Vite for fast builds and hot-module replacement.
* **Routing:** `react-router-dom` for handling page navigation and protected routes.
* **Styling:** Tailwind CSS combined with Vanilla CSS (`index.css`) for responsive and modern UI design.
* **State Management:** React Context API (`AuthContext`) for global authentication state, and component-level state hooks (`useState`, `useEffect`) for managing data fetching and UI state.
* **API Communication:** `axios` configured with interceptors to automatically attach JWT authorization headers to backend requests.

### Backend
* **Core Framework:** FastAPI (Python), providing high-performance, asynchronous RESTful APIs with automatic OpenAPI (Swagger) documentation.
* **Database & ORM:** SQLAlchemy manages database operations. The default configuration uses SQLite (`learning_path.db`), but it includes setup structures capable of connecting to PostgreSQL via `DATABASE_URL` adjustments in the `.env` file.
* **Generative AI Integration:** `google-generativeai` package interfaces with Google's Gemini API (`gemini-flash-latest` model). It processes user profiles to dynamically generate structured JSON curriculums.
* **Authentication:** JWT (JSON Web Tokens) based authentication.

## 3. High-Level Architecture & Workflow

The architecture follows a classic Client-Server model relying on stateless REST APIs:

1. **User Authentication:** 
   * A user interacts with the React frontend to register or login. 
   * The backend validates credentials and issues a JWT token.
   * The frontend stores the token in `localStorage` and `axios` automatically passes it as a `Bearer` token in all subsequent API requests.

2. **Profile Creation & Curriculum Generation (The "Setup" Flow):**
   * The user fills out a preference form (`ProfileForm.jsx`) outlining their goal, hours available, experience level, and learning style.
   * A `POST /api/profile` request saves this data in the database.
   * Immediately after, the frontend requests `POST /api/curriculum/generate`.
   * The backend `AIService` constructs a detailed prompt using the profile and calls the Gemini AI API, instructing it to return a specific JSON schema.
   * The generated JSON is parsed, validated against Pydantic models (`CurriculumData`), and stored in the database. The curriculum ID is returned to the frontend.

3. **Dashboard & Progress Tracking:**
   * The frontend routes the user to the `/dashboard/:curriculumId`.
   * Data is fetched via `GET /api/curriculum/{id}`.
   * The UI renders the learning path visually using components like `TimelineView`, `PhaseCard`, and `ResourceCard`.
   * Users can tick checkboxes to mark topics as complete. This triggers `PUT /api/progress/topic/...` on the backend, which updates the database in real-time.

## 4. Code Structure Breakdown

### Local Project Root
Contains both applications and setup scripts:
* `learning-path-frontend/`: React Vite application.
* `learning-path-backend/`: FastAPI Python application.
* `setup.bat`: Windows batch script to configure paths and databases automatically.

### Backend (`learning-path-backend/app/`)
* `main.py`: Entry point for FastAPI. Initializes the database and includes API routers. Configures CORS and request logging.
* `database.py`: SQLAlchemy setup including `engine`, `SessionLocal`, and SQLite foreign-key configurations.
* `config.py`: Environment variable loading (API keys, DB URLs) using Pydantic's `BaseSettings`.
* `api/`: Contains route definitions for various domains:
  * `auth.py`: Registration and login endpoints.
  * `profile.py`: User profile CRUD.
  * `curriculum.py`: AI Generation triggers and curriculum retrieval.
  * `progress.py`: Updates topic completion statuses.
  * `chat.py`: Endpoints for chat-based curriculum refinement.
* `models/` & `schemas/`: 
  * `models/` (Pydantic): Data validation for incoming requests and outgoing responses.
  * `schemas/` (SQLAlchemy): Database table mappings.
* `services/`: Core business logic decoupled from API routes.
  * `ai_service.py`: Contains `AIService` which handles Gemini API integration. Manages prompt building and JSON extraction.
  * `curriculum_generator.py`: Orchestrates loading profiles from DB, calling `ai_service`, and writing the newly generated curriculum back to DB.

### Frontend (`learning-path-frontend/src/`)
* `App.jsx`: The root component housing the `react-router-dom` configuration. Manages routing logic between `ProtectedRoute` (requires login) and `PublicOnlyRoute`.
* `pages/`: 
  * `Home.jsx`: Landing page.
  * `Auth.jsx`: Login and Registration views.
  * `Setup.jsx`: Post-login profile creation and loading screen during AI generation.
  * `Dashboard.jsx`: Main hub viewing the curriculum and progress.
* `components/`: Modular, reusable UI chunks:
  * `ProfileForm.jsx`: The intake form for learning preferences.
  * `TimelineView.jsx`: Visual representation of sequential phases.
  * `PhaseCard.jsx` & `TopicItem.jsx`: Render specific segments of the curriculum.
* `services/`: 
  * `api.js`: Axios configuration, defining structured export objects (`authAPI`, `profileAPI`, `curriculumAPI`, `progressAPI`) to interact with the backend cleanly.
* `context/`: 
  * `AuthContext.jsx`: A React Context provider that wraps the application, exposing `isAuthenticated`, `login`, and `logout` functions to any component.
* `index.css`: Contains CSS variables, Tailwind directives, and global styles for the modern, dynamic aesthetic.

## 5. Extensibility & Future Development
* **Chatbot Refinement:** The backend already contains endpoints (`chat.py`) and AI workflows (`ai_service.py chat_refine()`) to allow users to talk to the AI to modify specific parts of their curriculum. This is currently available in the backend but may require UI integration in the frontend.
* **Database Migrations:** Currently, the app relies on `Base.metadata.create_all()` in `database.py`. As the app scales, implementing Alembic for database migrations will be necessary to handle schema changes gracefully.
* **Environment Configuration:** The platform is configured to be environment variable-driven (`.env`). Migrating from the default SQLite to a robust PostgreSQL cluster is as simple as updating the `DATABASE_URL` string in the backend `.env`.

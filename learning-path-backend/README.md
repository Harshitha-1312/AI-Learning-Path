# AI-Powered Learning Path Generator - Backend

## Overview
FastAPI backend for the AI-powered personalized learning path generator. Uses Anthropic Claude for curriculum generation and PostgreSQL for data persistence.

## Setup

### Prerequisites
- Python 3.9+
- PostgreSQL database
- Anthropic API key

### Installation

1. Create virtual environment:
```bash
python -m venv venv
venv\Scripts\activate  # Windows
```

2. Install dependencies:
```bash
pip install -r requirements.txt
```

3. Configure environment:
```bash
cp .env.example .env
# Edit .env with your database URL and API key
```

4. Run the server:
```bash
uvicorn app.main:app --reload
```

The API will be available at `http://localhost:8000`

## API Documentation

Once running, visit:
- Swagger UI: `http://localhost:8000/docs`
- ReDoc: `http://localhost:8000/redoc`

## Environment Variables

- `DATABASE_URL`: PostgreSQL connection string
- `ANTHROPIC_API_KEY`: Your Anthropic API key
- `CORS_ORIGINS`: Comma-separated list of allowed origins

## API Endpoints

### Profile
- `POST /api/profile` - Create profile
- `GET /api/profile/{id}` - Get profile
- `PUT /api/profile/{id}` - Update profile

### Curriculum
- `POST /api/curriculum/generate` - Generate curriculum
- `GET /api/curriculum/{id}` - Get curriculum
- `PUT /api/curriculum/{id}` - Update curriculum

### Chat
- `POST /api/chat/message` - Send chat message
- `GET /api/chat/history/{curriculum_id}` - Get chat history

### Progress
- `PUT /api/progress/topic/{curriculum_id}/{phase}/{topic}` - Mark topic complete
- `GET /api/progress/{curriculum_id}` - Get progress stats

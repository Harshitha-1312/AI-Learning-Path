# AI-Powered Learning Path Generator

A full-stack web application that uses AI to create personalized learning curricula based on individual student goals, experience level, and time constraints.

## 🚀 Features

- **AI-Powered Curriculum Generation**: Uses Anthropic Claude to create personalized learning paths
- **Interactive Dashboard**: Beautiful UI to track progress through phases and topics
- **Progress Tracking**: Mark topics as complete and visualize your learning journey
- **AI Chat Refinement**: Chat with AI to modify and refine your curriculum
- **Responsive Design**: Works seamlessly on desktop and mobile devices

## 📁 Project Structure

```
learning-path-generator/
├── learning-path-backend/     # FastAPI backend
│   ├── app/
│   │   ├── api/              # API endpoints
│   │   ├── models/           # Pydantic models
│   │   ├── schemas/          # Database schemas
│   │   ├── services/         # Business logic & AI
│   │   ├── config.py
│   │   ├── database.py
│   │   └── main.py
│   ├── requirements.txt
│   └── README.md
│
└── learning-path-frontend/    # React + Vite frontend
    ├── src/
    │   ├── components/       # Reusable components
    │   ├── pages/           # Page components
    │   ├── services/        # API integration
    │   └── App.jsx
    ├── package.json
    └── README.md
```

## 🛠️ Tech Stack

### Backend
- **Framework**: FastAPI
- **Database**: PostgreSQL with SQLAlchemy
- **AI**: Anthropic Claude API
- **Validation**: Pydantic

### Frontend
- **Framework**: React 18
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Routing**: React Router v6
- **HTTP Client**: Axios

## 📋 Prerequisites

- Python 3.9+
- Node.js 16+
- PostgreSQL database
- Anthropic API key

## 🚀 Quick Start

### 1. Backend Setup

```bash
cd learning-path-backend

# Create virtual environment
python -m venv venv
venv\Scripts\activate  # Windows

# Install dependencies
pip install -r requirements.txt

# Configure environment
cp .env.example .env
# Edit .env with your database URL and Anthropic API key

# Run server
uvicorn app.main:app --reload
```

Backend will run at `http://localhost:8000`

### 2. Frontend Setup

```bash
cd learning-path-frontend

# Install dependencies
npm install

# Configure environment
cp .env.example .env
# Edit .env if needed (default backend URL is http://localhost:8000)

# Run development server
npm run dev
```

Frontend will run at `http://localhost:5173`

## 🔑 Environment Variables

### Backend (.env)
```env
DATABASE_URL=postgresql://user:password@localhost:5432/learning_path
ANTHROPIC_API_KEY=sk-ant-your-api-key-here
CORS_ORIGINS=http://localhost:5173,http://localhost:3000
```

### Frontend (.env)
```env
VITE_API_URL=http://localhost:8000
```

## 📖 Usage

1. **Create Profile**: Visit the app and click "Get Started" to create your learning profile
2. **AI Generation**: Fill out the form with your learning goals and preferences
3. **View Dashboard**: Explore your personalized curriculum with phases, topics, and resources
4. **Track Progress**: Mark topics as complete as you learn
5. **Refine with AI**: Use the chat interface to modify your learning path

## 🎯 API Endpoints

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

## 📚 Documentation

- Backend API docs: `http://localhost:8000/docs` (Swagger UI)
- Backend ReDoc: `http://localhost:8000/redoc`

## 🎨 Design Features

- Modern gradient backgrounds
- Color-coded phase cards
- Interactive progress bars
- Responsive timeline view
- Smooth animations and transitions
- Accessible UI components

## 🔮 Future Enhancements

- User authentication and multi-user support
- Email reminders for learning schedule
- Gamification (badges, streaks, points)
- Social features (share paths, community)
- Advanced analytics dashboard
- Mobile app (React Native)
- Certificate generation

## 📝 License

MIT License - feel free to use this project for your own learning platform!

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 💡 Acknowledgments

- Built with Anthropic Claude for AI-powered curriculum generation
- Designed with modern web development best practices
- Inspired by the need for personalized, adaptive learning experiences

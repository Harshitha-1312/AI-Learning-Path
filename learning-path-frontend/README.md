# AI-Powered Learning Path Generator - Frontend

## Overview
React + Vite frontend for the AI-powered personalized learning path generator. Features a beautiful, responsive UI with Tailwind CSS.

## Features
- 🎯 Personalized learning path creation
- 📊 Progress tracking dashboard
- 💬 AI-powered curriculum refinement chat
- 📱 Fully responsive design
- ⚡ Fast and modern with Vite

## Setup

### Prerequisites
- Node.js 16+
- Backend API running (see backend README)

### Installation

1. Install dependencies:
```bash
npm install
```

2. Configure environment:
```bash
cp .env.example .env
# Edit .env if backend URL is different
```

3. Run development server:
```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ProfileForm.jsx
│   ├── PhaseCard.jsx
│   ├── TopicItem.jsx
│   ├── ResourceCard.jsx
│   ├── ProgressBar.jsx
│   ├── TimelineView.jsx
│   ├── ChatInterface.jsx
│   └── LoadingSpinner.jsx
├── pages/              # Page components
│   ├── Home.jsx
│   ├── Setup.jsx
│   ├── Dashboard.jsx
│   └── Chat.jsx
├── services/           # API integration
│   └── api.js
└── App.jsx            # Main app with routing
```

## Pages

### Home (`/`)
Landing page with feature highlights and call-to-action

### Setup (`/setup`)
Profile creation form for generating personalized curriculum

### Dashboard (`/dashboard/:curriculumId`)
Main learning dashboard with:
- Progress overview
- Phase timeline
- Curriculum phases and topics
- Resource links
- Progress tracking

### Chat (`/chat/:curriculumId`)
AI chat interface for curriculum refinement

## Building for Production

```bash
npm run build
```

Build output will be in the `dist/` directory.

## Environment Variables

- `VITE_API_URL` - Backend API URL (default: http://localhost:8000)

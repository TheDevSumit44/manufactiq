# ManufactIQ Frontend

Modern React frontend for ManufactIQ - Industrial AI Assistant for Manufacturing Floors.

## 🚀 Quick Start

### Prerequisites
- Node.js 16+
- npm or yarn
- ManufactIQ backend running on http://localhost:8000

### Installation

```bash
# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Start development server
npm run dev
```

Frontend will open at **http://localhost:3000**

## 📁 Project Structure

```
src/
├── pages/
│   ├── Landing.tsx          # Home page with features
│   ├── Features.tsx         # Detailed features page
│   ├── Login.tsx            # Authentication (demo)
│   ├── OperatorDashboard.tsx # Chat interface
│   ├── EngineerDashboard.tsx # Upload & analytics
│   └── NotFound.tsx         # 404 page
├── components/
│   ├── Navbar.tsx           # Navigation bar
│   └── ProtectedRoute.tsx   # Auth wrapper
├── App.tsx                  # Main app with routing
├── store.ts                 # Zustand state management
├── api.ts                   # Axios API client
└── main.tsx                 # Entry point
```

## 🎨 Tech Stack

- **Framework**: React 18 + TypeScript
- **Build**: Vite (ultra-fast)
- **Styling**: Tailwind CSS + orange theme
- **State**: Zustand (lightweight)
- **UI Icons**: Lucide React
- **Routing**: React Router v6
- **API**: Axios

## 🔧 Configuration

### Environment Variables

```bash
VITE_API_URL=http://localhost:8000  # Backend URL
```

### Tailwind Colors

The theme uses orange (#EA580C) as primary color:
- `primary-50` to `primary-900`: Orange gradient
- Configured in `tailwind.config.js`

## 📱 Features

### Pages

#### Landing Page
- Hero section with call-to-actions
- Features overview
- Statistics
- Testimonials section

#### Features Page
- 9 detailed feature cards
- How it works (5-step process)
- Tech stack overview

#### Login (Demo)
- Role-based login (Operator/Engineer)
- Machine selection for operators
- No password required (demo mode)

#### Operator Dashboard
- Real-time chat interface
- Machine selection dropdown
- Message history with metadata
- Safety warning display
- Citation sources
- Feedback buttons (helpful/not_helpful/escalate)

#### Engineer Dashboard
- System health metrics
- PDF upload form
- File upload with drag-and-drop
- Recently uploaded files list
- Version management info

## 🎯 Key Components

### Store (Zustand)

```typescript
useAuthStore()      // Authentication & user data
useChatStore()      // Chat messages & machine selection
useDocumentStore()  // Document upload state
```

### API Client

```typescript
api.askQuestion(machineId, query)      // Send query to backend
api.uploadDocument(formData)             // Upload PDF
api.submitFeedback(queryLogId, rating)  // Submit feedback
api.checkHealth()                        // Check backend status
```

## 🚀 Build & Deploy

### Development
```bash
npm run dev
```

### Production Build
```bash
npm run build
npm run preview
```

### Deploy to Vercel
```bash
npm install -g vercel
vercel
```

## 🔐 Security

- **Environment variables**: Never commit `.env` files
- **API keys**: Stored securely in .env
- **CORS**: Configured for localhost development
- **Demo mode**: No real authentication (use test credentials)

## 🧪 Testing

The frontend expects the backend API running at `http://localhost:8000`:

```bash
# Backend health check
curl http://localhost:8000/health

# Backend should return:
{
  "status": "ok",
  "indexed_chunks": 42,
  "llm_provider": "groq",
  "llm_model": "llama-3.1-8b-instant"
}
```

## 📋 Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run ESLint (if configured)
```

## 🎨 Styling Guide

### Colors
- **Primary**: Orange (#EA580C)
- **Gray**: 50-900 scale
- **Status**: Green (success), Red (error), Yellow (warning)

### Components
- Use Tailwind utility classes
- Follow responsive design (md: breakpoint for tablets)
- Include hover/transition states

### Icons
- Use Lucide React (lucide-react package)
- Size 18-24px for most UI elements

## 🔄 State Management

### Auth Store
```typescript
{
  isAuthenticated: boolean
  user: { id, name, role, machineId, lineId }
  login(user)
  logout()
}
```

### Chat Store
```typescript
{
  messages: ChatMessage[]
  selectedMachine: string
  addMessage(message)
  updateMessage(id, updates)
  clearMessages()
  setSelectedMachine(id)
}
```

### Document Store
```typescript
{
  documents: Document[]
  loading: boolean
  error: string | null
  addDocument(doc)
  setDocuments(docs)
  setLoading(bool)
  setError(error)
}
```

## 🐛 Troubleshooting

### Backend not connecting
- Ensure backend is running: `python backend/main.py`
- Check API URL in `.env`: `VITE_API_URL=http://localhost:8000`
- Check CORS settings in backend

### Styling issues
- Run `npm run dev` to restart Vite
- Clear browser cache (Ctrl+Shift+Delete)
- Check if Tailwind classes are compiled

### TypeScript errors
- Run `npm install` to ensure all types are installed
- Check `tsconfig.json` configuration

## 📖 Documentation

- Backend: See `../shopfloor-ai/README.md`
- API Spec: See `../shopfloor-ai/SYSTEM_STATUS.md`
- Deployment: See `../shopfloor-ai/DEPLOYMENT_GUIDE.md`

## 🤝 Contributing

1. Create a feature branch
2. Make your changes
3. Test locally
4. Submit a pull request

## 📝 License

MIT License - See LICENSE file

---

**Version**: 1.0.0  
**Last Updated**: December 2026  
**Status**: Production Ready ✅

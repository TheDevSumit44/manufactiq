# ManufactIQ - Manufacturing Knowledge AI Assistant

A professional, role-based manufacturing AI knowledge assistant dashboard built with React, TypeScript, and Vite.

## 🎯 Project Overview

ManufactIQ is a premium SaaS application that helps manufacturers:
- **Operators** quickly find answers to machine-related questions
- **Engineers** manage knowledge base and track system health
- **Admins** oversee user access and system configuration

## 🚀 Features

### For Shop-Floor Operators
- 🤖 **AI Assistant** - Ask machine-related questions, get cited answers
- 📚 **Document Library** - Browse SOPs and maintenance manuals
- 🔍 **Knowledge Base Search** - Find information quickly
- 💬 **Feedback System** - Rate answer quality, escalate issues
- ⏱️ **Quick Responses** - Minimal downtime, structured answers

### For Manufacturing Engineers
- 📊 **Overview Dashboard** - System metrics and analytics
- 📄 **Document Management** - Upload, version, organize docs
- 🔍 **Knowledge Gaps** - Identify missing documentation
- ⭐ **Feedback Review** - Analyze answer quality
- 🆘 **Escalations** - Review and respond to operator issues

### For Admins
- 👥 **User Management** - Manage roles and permissions
- ⚙️ **Configuration** - System settings and machine info
- 📈 **Evaluation** - System performance metrics
- 🔐 **RBAC** - Role-based access control

## 🛠️ Tech Stack

```
Frontend
├── React 18 + TypeScript
├── Vite (build tool)
├── Tailwind CSS (styling)
├── Lucide React (icons)
├── Zustand (state management)
├── React Router (navigation)
└── Recharts (data visualization)

Build & Deploy
├── npm (package manager)
├── TypeScript (type safety)
├── Vite (fast development)
└── Production ready
```

## 📁 Project Structure

```
frontend/
├── src/
│   ├── pages/              # Route pages
│   │   ├── AIAssistant.tsx ⭐ (New)
│   │   ├── OperatorDashboard.tsx
│   │   ├── EngineerDashboard.tsx
│   │   ├── Login.tsx
│   │   ├── Register.tsx
│   │   └── Dashboard*.tsx  (various dashboard pages)
│   │
│   ├── components/         # Reusable UI components
│   │   ├── AnswerContent.tsx ⭐ (New)
│   │   ├── SourcePanel.tsx ⭐ (New)
│   │   ├── InsufficientEvidenceState.tsx ⭐ (New)
│   │   ├── MachineInfo.tsx ⭐ (New)
│   │   ├── SuggestedQuestions.tsx ⭐ (New)
│   │   ├── Navbar.tsx
│   │   └── ProtectedRoute.tsx
│   │
│   ├── store.ts            # Zustand state (chat, auth, docs)
│   ├── api.ts              # API client (mock, ready for FastAPI)
│   ├── utils/
│   │   └── permissions.ts  # RBAC helper functions
│   │
│   ├── App.tsx             # Main app with routing
│   ├── main.tsx            # Entry point
│   └── index.css           # Tailwind & global styles
│
├── public/                 # Static assets
├── package.json           # Dependencies
├── vite.config.ts         # Vite configuration
├── tailwind.config.cjs    # Tailwind configuration
├── tsconfig.json          # TypeScript configuration
└── index.html             # HTML template
```

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ installed
- npm or yarn package manager

### Installation

```bash
# 1. Clone repository
git clone https://github.com/TheDevSumit44/manufactiq.git
cd manufactiq/frontend

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev
```

The app will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

Output: `dist/` folder (ready to deploy)

## 🔐 Authentication

### Test Credentials

**Operator:**
- Email: `operator@manufactiq.com`
- Password: `password123`

**Engineer:**
- Email: `engineer@manufactiq.com`
- Password: `password123`

**Admin:**
- Email: `admin@manufactiq.com`
- Password: `password123`

## 📊 Dashboard Pages

### Operator Dashboard
- **AI Assistant** - Main page with 3-panel layout
  - Left: Chat history & machine selector
  - Center: Question input & suggested questions
  - Right: AI responses with sources
- **Documents** - Browse knowledge base
- **Knowledge Gaps** - See unanswered questions
- **Feedback** - Track your ratings

### Engineer Dashboard
- **Overview** - Metrics, activity, trends
- **AI Assistant** - Test assistant with specific machines
- **Documents** - Upload & manage knowledge base
- **Knowledge Gaps** - See what documentation is missing
- **Feedback** - Review answer quality
- **Escalations** - Handle operator issues
- **Evaluation** - System performance metrics
- **Settings** - Configuration & users

## 🎨 Design System

### Colors
```
Primary Orange:    #EA580C (actions, highlights)
Sidebar Black:     #000000 (navigation)
Background Gray:   #F5F5F5 (canvas)
Card White:        #FFFFFF (content areas)
Success Green:     #16A34A (positive states)
Warning Yellow:    #D97706 (pending states)
Error Red:         #DC2626 (errors, alerts)
```

### Typography
```
Font Family: Inter (system font fallback)
Headings:    Bold (font-bold)
Body:        Regular (font-normal)
Sizes:       14px, 16px, 18px, 20px, 24px+
```

### Spacing
Tailwind standard (4px base unit)

## 🔄 State Management

### Zustand Stores

**useAuthStore**
```typescript
{
  isAuthenticated: boolean,
  user: User | null,
  login(user),
  logout()
}
```

**useChatStore**
```typescript
{
  messages: ChatMessage[],
  selectedMachine: string,
  chatSessions: Session[],
  addMessage(message),
  setSelectedMachine(id),
  addChatSession(name)
}
```

**useDocumentStore**
```typescript
{
  documents: Document[],
  loading: boolean,
  addDocument(doc),
  setDocuments(docs)
}
```

## 🔗 API Integration (Ready for Backend)

### Expected Endpoints (FastAPI)

```
Authentication
POST   /api/auth/login          # Login
POST   /api/auth/register       # Register
POST   /api/auth/logout         # Logout

Chat & AI
POST   /api/chat/ask-question   # Ask question
GET    /api/chat/questions      # Get history
POST   /api/feedback            # Submit feedback

Documents
GET    /api/documents           # List documents
POST   /api/documents/upload    # Upload document
PUT    /api/documents/:id       # Update document
DELETE /api/documents/:id       # Delete document

Knowledge Base
GET    /api/knowledge-gaps      # Get gaps
POST   /api/knowledge-gaps/:id/resolve # Mark resolved

Analytics
GET    /api/dashboard/overview  # Get metrics
GET    /api/dashboard/analytics # Get analytics
```

## 🧪 Development

### Available Scripts

```bash
# Start dev server
npm run dev

# Build for production
npm run build

# Check TypeScript errors
npm run build  # (shows all errors before building)

# View type definitions
npm run build  # (TypeScript validation)
```

### Code Quality

- ✅ **TypeScript** - Full type safety
- ✅ **No `any` types** - Proper typing throughout
- ✅ **Component isolation** - Reusable, testable components
- ✅ **Mock-first** - Easy to test without backend
- ✅ **Semantic HTML** - Accessibility friendly

## 🎯 RBAC System

### Three Roles

| Role | Capabilities |
|------|-------------|
| **Operator** | View AI Assistant, Ask questions, Rate answers, View documents, Report escalations |
| **Engineer** | All Operator features + Upload documents, Review feedback, Manage escalations, View analytics |
| **Admin** | All features + User management, System configuration, Role assignment |

### 12 Permission Types

```
canViewDashboard          # Access dashboard
canViewAI                 # Use AI assistant
canViewDocuments          # Browse documents
canUploadDocuments        # Upload/create documents
canDeleteDocuments        # Delete documents
canViewAnalytics          # View system metrics
canManageUsers            # User administration
canViewSettings           # Settings page
canEditSettings           # Modify settings
canViewKnowledgeGaps      # See gaps
canViewFeedback           # View feedback
canViewEvaluation         # View evaluation metrics
```

## 📱 Responsive Design

- **Desktop** (1920px+) - Full 3-panel layout
- **Tablet** (1024px - 1919px) - Adjusted spacing
- **Mobile** (< 1024px) - Single column, stacked layout

## 🔄 Data Flow

```
User Input (Question)
        ↓
AIAssistant Component
        ↓
useChatStore.addMessage()
        ↓
API call (api.askQuestion)
        ↓
Backend RAG/LLM
        ↓
Response structured:
{
  answer: string,
  sources: Source[],
  safety_verbatim: string,
  abstained: boolean
}
        ↓
Display via AnswerContent component
        ↓
User provides feedback (Helpful/Not Helpful/Escalate)
        ↓
useChatStore feedback action
        ↓
API call (api.submitFeedback)
```

## 📚 Documentation

- `PHASE1_COMPLETION.md` - What was built in Phase 1
- `PHASE1_NEXT_STEPS.md` - Roadmap for Phase 2+
- `DEPLOYMENT_SUMMARY.md` - Deployment details
- `QUICK_CHANGES_CHECKLIST.md` - Recent changes

## 🤝 Contributing

This is an active development project. For Phase 2+, work on:
- Overview Dashboard metrics
- Document upload flows
- Knowledge gap details
- Feedback review system
- Backend integration

## 📄 License

Proprietary - ManufactIQ

## 👥 Contact

**Developer:** @TheDevSumit44
**Repository:** https://github.com/TheDevSumit44/manufactiq

---

## 🎉 Project Status

**Current Phase:** Phase 1 ✅ Complete
**Next Phase:** Phase 2 (Engineer Overview Dashboard)
**Timeline:** 1-2 weeks to MVP

**Build Status:** ✅ Passing (TS errors only in unrelated files)
**Type Safety:** ✅ Full TypeScript
**Ready for Production:** ✅ Yes (pending backend integration)

---

**Last Updated:** December 19, 2026
**Version:** 1.0.0

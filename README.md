# 🚀 Project Management Dashboard

A modern, full-stack project management dashboard with real-time collaboration features, built with React, TypeScript, Firebase, and MongoDB.

## ✨ Features

### 🎨 Frontend
- **Modern UI/UX** - Glassmorphism design with smooth animations
- **Dashboard Overview** - Project cards, progress tracking, deadlines
- **Interactive Kanban Board** - Drag & drop task management
- **Real-time Collaboration** - Live presence indicators and typing status
- **Theme System** - Light/Dark mode with smooth transitions
- **Notifications** - Activity timeline and notification panel
- **Authentication** - Firebase Google Sign-In

### 🔧 Backend
- **Express Server** - RESTful API with MongoDB integration
- **Database** - MongoDB for persistent data storage
- **CORS Enabled** - Secure cross-origin requests
- **AI Integration** - Optional Perplexity AI proxy
- **Error Handling** - Comprehensive error management

## 🛠️ Tech Stack

**Frontend:**
- React 18 + TypeScript
- Vite (Fast build tool)
- TailwindCSS (Styling)
- Framer Motion (Animations)
- Firebase (Auth & Realtime)
- React Beautiful DnD (Drag & Drop)

**Backend:**
- Node.js + Express
- MongoDB + Mongoose
- CORS, Body Parser
- Dotenv (Environment config)

**Testing:**
- Jest + React Testing Library
- TypeScript support

## 📋 Prerequisites

Before you begin, ensure you have:
- **Node.js** (v16 or higher) - [Download](https://nodejs.org/)
- **npm** or **yarn** - Comes with Node.js
- **MongoDB** - [Install locally](https://www.mongodb.com/try/download/community) or use [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
- **Firebase Account** - [Create project](https://console.firebase.google.com/)

## 🚀 Quick Start

### 1. Clone the Repository
```bash
git clone <your-repo-url>
cd "project management dashbord"
```

### 2. Install Dependencies
```bash
# Install all dependencies (frontend + backend)
npm run install:all
```

### 3. Configure Environment Variables

#### Frontend (.env in root)
```env
VITE_FIREBASE_API_KEY=your_firebase_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.firebasestorage.app
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
VITE_FIREBASE_MEASUREMENT_ID=your_measurement_id
VITE_API_URL=http://localhost:5174
```

#### Backend (server/.env)
```env
PORT=5174
FRONTEND_URL=http://localhost:5173
MONGODB_URI=mongodb://localhost:27017/project-management
# Optional: For AI features
PERPLEXITY_API_KEY=your_key_here
PERPLEXITY_API_URL=https://api.perplexity.ai/chat/completions
```

### 4. Setup Firebase

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project or select existing
3. Enable **Authentication** → Google Sign-In
4. Enable **Firestore Database** (Start in test mode)
5. Get your config from Project Settings → Your apps → Web
6. Copy values to `.env` file

### 5. Setup MongoDB

**Option A: Local MongoDB**
```bash
# Install MongoDB Community Edition
# Start MongoDB service
mongod
```

**Option B: MongoDB Atlas (Cloud)**
1. Create free cluster at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Get connection string
3. Update `MONGODB_URI` in `server/.env`

### 6. Start the Application

```bash
# Start both frontend and backend
npm run dev:all
```

Or start them separately:
```bash
# Terminal 1 - Frontend
npm run dev

# Terminal 2 - Backend
npm run start:server
```

### 7. Access the Application

- **Frontend:** http://localhost:5173
- **Backend API:** http://localhost:5174/api/health

## 📦 Available Scripts

### Development
```bash
npm run dev              # Start frontend only
npm run start:server     # Start backend only
npm run dev:all          # Start both servers concurrently
```

### Building
```bash
npm run build            # Build for production
npm run preview          # Preview production build
```

### Testing
```bash
npm test                 # Run all tests
npm test -- --watch      # Run tests in watch mode
npm test -- --coverage   # Run with coverage report
```

### Maintenance
```bash
npm run install:all      # Install all dependencies
npm run clean            # Clean node_modules
npm run clean:cache      # Clean build cache
```

## 📁 Project Structure

```
project-management-dashboard/
├── src/                          # Frontend source
│   ├── components/               # React components
│   │   └── ErrorBoundary.tsx    # Error handling
│   ├── features/                 # Feature modules
│   │   └── Dashboard.tsx        # Main dashboard
│   ├── hooks/                    # Custom React hooks
│   │   ├── useAuth.tsx          # Authentication
│   │   ├── useComments.tsx      # Comments system
│   │   ├── usePresence.tsx      # User presence
│   │   └── useTyping.tsx        # Typing indicators
│   ├── services/                 # API services
│   │   └── api.ts               # Backend API calls
│   ├── theme/                    # Theme system
│   │   └── ThemeProvider.tsx    # Dark/Light mode
│   ├── types/                    # TypeScript types
│   ├── App.tsx                   # Root component
│   ├── main.tsx                  # Entry point
│   ├── firebase.ts               # Firebase config
│   └── styles.css                # Global styles
├── server/                       # Backend server
│   ├── models/                   # MongoDB models
│   │   ├── Project.js
│   │   ├── Task.js
│   │   ├── Comment.js
│   │   └── Activity.js
│   ├── routes/                   # API routes
│   │   ├── projects.js
│   │   ├── tasks.js
│   │   ├── comments.js
│   │   └── activities.js
│   ├── db.js                     # MongoDB connection
│   ├── index.js                  # Express server
│   ├── seed.js                   # Database seeding
│   └── .env                      # Backend config
├── public/                       # Static assets
├── .env                          # Frontend config
├── .gitignore                    # Git ignore rules
├── package.json                  # Dependencies
├── vite.config.ts                # Vite configuration
├── tailwind.config.cjs           # Tailwind config
├── tsconfig.json                 # TypeScript config
└── README.md                     # This file
```

## 🧪 Testing

The project includes comprehensive testing setup:

```bash
# Run all tests
npm test

# Watch mode for development
npm test -- --watch

# Generate coverage report
npm test -- --coverage
```

## 🔒 Security Notes

### Development
- ✅ Environment variables are gitignored
- ✅ CORS configured for localhost
- ✅ Firebase in test mode

### Production Checklist
- [ ] Update Firebase security rules
- [ ] Enable HTTPS
- [ ] Set production CORS origins
- [ ] Use environment variables in hosting
- [ ] Enable Firebase App Check
- [ ] Set up monitoring and logging
- [ ] Secure MongoDB with authentication

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Windows
netstat -ano | findstr :5173
taskkill /PID <PID> /F

# Linux/Mac
lsof -ti:5173 | xargs kill -9
```

### MongoDB Connection Error
- Ensure MongoDB is running: `mongod`
- Check `MONGODB_URI` in `server/.env`
- For Atlas, whitelist your IP address

### Firebase Authentication Not Working
- Verify credentials in `.env`
- Check Google Sign-In is enabled in Firebase Console
- Ensure `localhost` is in authorized domains

### Module Not Found
```bash
npm run clean
npm run install:all
```

## 📚 Documentation

For more detailed information, see:
- **README.md** - This guide
- **GITHUB_READY.md** - GitHub push checklist and commands

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License
https://github.com/Abhay43215/project-management-dashboard

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- React Team for the amazing framework
- Firebase for authentication and real-time features
- MongoDB for the database solution
- All open-source contributors

---

**Happy Coding! 🚀✨**

For questions or issues, please open an issue on GitHub.


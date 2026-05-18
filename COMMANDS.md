# 🎯 Quick Command Reference

## 📦 Installation Commands

### Backend
```bash
cd backend
npm install
```

### Frontend
```bash
cd frontend
npm install
```

## 🚀 Running the Application

### Start Backend (Terminal 1)
```bash
cd backend
npm run dev
```
Server runs on: `http://localhost:5000`

### Start Frontend (Terminal 2)
```bash
cd frontend
npm run dev
```
App runs on: `http://localhost:3000`

## 🗄️ Database Commands

### Add Sample Products
```bash
cd backend
npm run add-products
```

### Connect to MongoDB
Already configured in `.env` file with `MONGO_URI`

## 🔧 Development Commands

### Backend
```bash
# Start with nodemon (auto-restart)
npm run dev

# Start without nodemon
npm start

# Add sample products
npm run add-products
```

### Frontend
```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📝 Git Commands

### Initial Setup
```bash
git init
git add .
git commit -m "Initial commit: MERN e-commerce project"
git branch -M main
git remote add origin https://github.com/yourusername/your-repo.git
git push -u origin main
```

### Regular Updates
```bash
# Check status
git status

# Add all changes
git add .

# Commit with message
git commit -m "Your commit message"

# Push to GitHub
git push
```

### Useful Git Commands
```bash
# View commit history
git log --oneline

# Create new branch
git checkout -b feature-name

# Switch branches
git checkout main

# Pull latest changes
git pull origin main

# View remote URL
git remote -v
```

## 🧪 Testing API Endpoints

### Using curl (Command Line)

#### Register User
```bash
curl -X POST http://localhost:5000/api/users/register \
  -H "Content-Type: application/json" \
  -d "{\"name\":\"John Doe\",\"email\":\"john@example.com\",\"password\":\"password123\"}"
```

#### Login User
```bash
curl -X POST http://localhost:5000/api/users/login \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"john@example.com\",\"password\":\"password123\"}"
```

#### Get All Products
```bash
curl http://localhost:5000/api/products
```

#### Add Product
```bash
curl -X POST http://localhost:5000/api/products \
  -H "Content-Type: application/json" \
  -d "{\"title\":\"Test Product\",\"price\":29.99,\"image\":\"https://via.placeholder.com/300\",\"description\":\"Test description\",\"category\":\"Test\"}"
```

## 🔍 Debugging Commands

### Check Node Version
```bash
node --version
```

### Check npm Version
```bash
npm --version
```

### Clear npm Cache
```bash
npm cache clean --force
```

### Reinstall Dependencies
```bash
# Delete node_modules and package-lock.json
rm -rf node_modules package-lock.json

# Reinstall
npm install
```

### Check Running Processes
```bash
# Windows
netstat -ano | findstr :5000
netstat -ano | findstr :3000

# Mac/Linux
lsof -i :5000
lsof -i :3000
```

### Kill Process on Port
```bash
# Windows
# Find PID first, then:
taskkill /PID <PID> /F

# Mac/Linux
kill -9 <PID>
```

## 📦 Package Management

### Install Specific Package
```bash
npm install package-name
```

### Install Dev Dependency
```bash
npm install --save-dev package-name
```

### Uninstall Package
```bash
npm uninstall package-name
```

### Update Packages
```bash
npm update
```

### Check Outdated Packages
```bash
npm outdated
```

## 🌐 Environment Setup

### Create .env Files

#### Backend .env
```bash
# Windows
copy .env.example .env

# Mac/Linux
cp .env.example .env
```

#### Frontend .env
```bash
# Windows
copy .env.example .env

# Mac/Linux
cp .env.example .env
```

## 🚀 Deployment Commands

### Build Frontend for Production
```bash
cd frontend
npm run build
```

### Test Production Build Locally
```bash
cd frontend
npm run preview
```

### Deploy to Vercel (Frontend)
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
cd frontend
vercel
```

### Deploy to Render (Backend)
- Push to GitHub
- Connect repository on Render dashboard
- Configure environment variables
- Deploy automatically

## 🔐 MongoDB Atlas Commands

### Connection String Format
```
mongodb+srv://username:password@cluster.mongodb.net/database?retryWrites=true&w=majority
```

### Test Connection
```bash
# In backend directory with .env configured
node -e "require('dotenv').config(); const mongoose = require('mongoose'); mongoose.connect(process.env.MONGO_URI).then(() => console.log('Connected!')).catch(err => console.log('Error:', err));"
```

## 📊 Useful npm Scripts

### Backend (package.json)
```json
{
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js",
    "add-products": "node addProducts.js"
  }
}
```

### Frontend (package.json)
```json
{
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  }
}
```

## 🛠️ Troubleshooting Commands

### Clear Browser Cache
- Chrome: `Ctrl + Shift + Delete` (Windows) or `Cmd + Shift + Delete` (Mac)
- Or use Incognito/Private mode

### Check Backend Logs
```bash
cd backend
npm run dev
# Watch console output
```

### Check Frontend Logs
- Open browser console: `F12` or `Ctrl + Shift + I`
- Check Console tab for errors

### Verify Environment Variables
```bash
# Backend
cd backend
node -e "require('dotenv').config(); console.log(process.env.MONGO_URI ? 'MONGO_URI is set' : 'MONGO_URI is missing');"

# Frontend
cd frontend
node -e "console.log(process.env.VITE_API_URL || 'VITE_API_URL is missing');"
```

## 📱 Testing Responsive Design

### Browser DevTools
- Chrome: `F12` → Click device icon (or `Ctrl + Shift + M`)
- Test different screen sizes:
  - Mobile: 375px
  - Tablet: 768px
  - Desktop: 1024px+

## 🎨 Tailwind CSS Commands

### Rebuild CSS (if needed)
```bash
cd frontend
npx tailwindcss -i ./src/index.css -o ./dist/output.css --watch
```

## 📚 Documentation Commands

### Generate API Documentation
```bash
# Install globally
npm install -g apidoc

# Generate docs
apidoc -i backend/routes/ -o docs/
```

## 🔄 Update Project

### Pull Latest Changes
```bash
git pull origin main
cd backend && npm install
cd ../frontend && npm install
```

## 🎯 Quick Start (All in One)

### First Time Setup
```bash
# Backend
cd backend
npm install
copy .env.example .env
# Edit .env with your MongoDB URI
npm run add-products
npm run dev

# Frontend (new terminal)
cd frontend
npm install
copy .env.example .env
# Edit .env with backend URL
npm run dev
```

### Daily Development
```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend
cd frontend
npm run dev
```

## 💡 Pro Tips

1. **Always run backend before frontend**
2. **Keep both terminals open while developing**
3. **Check console logs for errors**
4. **Use browser DevTools for debugging**
5. **Commit changes regularly**
6. **Test on different screen sizes**
7. **Clear cache if changes don't appear**

## 🆘 Emergency Commands

### Reset Everything
```bash
# Stop all servers (Ctrl + C in terminals)

# Backend
cd backend
rm -rf node_modules package-lock.json
npm install

# Frontend
cd frontend
rm -rf node_modules package-lock.json
npm install

# Restart servers
```

### Reset Database
```bash
cd backend
npm run add-products
# This will clear and re-add sample products
```

---

**Keep this file handy for quick reference!** 🚀

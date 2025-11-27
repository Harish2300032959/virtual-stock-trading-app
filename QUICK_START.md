# Quick Start Guide

## 🚀 Getting Started in 5 Minutes

### Prerequisites
- Node.js 18+ and npm installed
- Git (optional)

### Step 1: Install Dependencies

```bash
npm install
```

### Step 2: Start Development Server

```bash
npm run dev
```

The app will open at `http://localhost:3000`

### Step 3: Login

Use these demo credentials:
- **Email**: `demo@example.com`
- **Password**: Any password (mock authentication)

### Step 4: Explore

- **Dashboard**: View portfolio overview and recent trades
- **Market**: Browse stocks and view charts
- **Portfolio**: See your holdings and order history
- **Competitions**: Join trading competitions
- **Tutorials**: Learn about trading

## 📦 Available Scripts

```bash
# Development
npm run dev          # Start dev server
npm run build        # Build for production
npm run preview      # Preview production build

# Code Quality
npm run lint         # Run ESLint
npm test             # Run tests
npm run test:watch   # Run tests in watch mode

# Utilities
npm run seed         # Generate seed data
```

## 🐳 Docker Quick Start

```bash
# Build image
docker build -t vsta .

# Run container
docker run -p 80:80 vsta

# Access at http://localhost
```

## 🧪 Running Tests

```bash
# Run all tests
npm test

# Watch mode
npm run test:watch

# Coverage report
npm run test:coverage
```

## 🔧 Configuration

### Environment Variables

Create a `.env` file (optional):

```env
VITE_API_BASE_URL=http://localhost:3001/api
```

### VS Code Setup

Install recommended extensions:
- ESLint
- Prettier
- Tailwind CSS IntelliSense
- TypeScript

## 📚 Next Steps

1. Read the [README.md](./README.md) for detailed documentation
2. Check [PROJECT_STRUCTURE.md](./PROJECT_STRUCTURE.md) for code organization
3. Review [COMMIT_GUIDELINES.md](./COMMIT_GUIDELINES.md) for contribution guidelines

## 🆘 Troubleshooting

### Port Already in Use
Change the port in `vite.config.ts`:
```typescript
server: {
  port: 3001, // Change to available port
}
```

### Build Errors
Clear cache and reinstall:
```bash
rm -rf node_modules package-lock.json
npm install
```

### Type Errors
Ensure TypeScript is properly configured:
```bash
npm run build
```

## 🎯 Key Features to Try

1. **Buy/Sell Stocks**: Click on any stock and use the Buy/Sell buttons
2. **View Charts**: Click on stocks to see price history
3. **Portfolio Tracking**: Monitor your gains/losses in real-time
4. **Market Search**: Use the search bar in the Market page

Enjoy trading! 📈


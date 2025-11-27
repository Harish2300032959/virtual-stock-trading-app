# Virtual Stock Trading App

A complete frontend application for virtual stock trading built with React, TypeScript, and Vite.

## 🚀 Features

- **Dashboard**: Overview of portfolio value, daily gains/losses, watchlist, and recent trades
- **Portfolio**: Detailed view of holdings, order history, and portfolio performance
- **Market**: Browse all stocks, view charts, and execute trades
- **Competitions**: Join trading competitions and compete for prizes
- **Tutorials**: Learn about stock trading and portfolio management
- **Real-time Updates**: Stock prices update every 10 seconds
- **Buy/Sell**: Execute trades with a simple modal interface
- **Charts**: Interactive price charts using Recharts

## 📁 Project Structure

```
src/
  api/          # API client and mock handlers
  assets/       # Static assets
  components/   # Reusable UI components
  contexts/     # React contexts (Auth, Portfolio)
  hooks/        # Custom React hooks
  pages/        # Page components
  styles/       # Global styles
  utils/        # Utility functions
  tests/        # Test files
public/         # Public assets
scripts/        # Utility scripts
```

## 🛠️ Tech Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **TailwindCSS** - Styling
- **React Router** - Routing
- **Recharts** - Charts
- **Axios** - HTTP client
- **Jest + React Testing Library** - Testing

## 📦 Installation

1. Clone the repository
2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file (optional, uses defaults):

```env
VITE_API_BASE_URL=http://localhost:3001/api
```

4. Start the development server:

```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000)

## 🧪 Testing

Run tests:

```bash
npm test
```

Run tests in watch mode:

```bash
npm run test:watch
```

Run tests with coverage:

```bash
npm run test:coverage
```

## 🏗️ Building

Build for production:

```bash
npm run build
```

Preview production build:

```bash
npm run preview
```

## 🐳 Docker

Build Docker image:

```bash
docker build -t virtual-stock-trading-app .
```

Run container:

```bash
docker run -p 80:80 virtual-stock-trading-app
```

## 📝 Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm test` - Run tests
- `npm run seed` - Generate seed data

## 🔐 Authentication

Demo credentials:
- Email: `demo@example.com`
- Password: Any password (mock authentication)

## 📊 Mock Data

The app uses mock data for demonstration. To generate seed data:

```bash
npm run seed
```

## 🎨 Styling

The app uses TailwindCSS with custom configuration. Styles are defined in:
- `tailwind.config.js` - Tailwind configuration
- `src/styles/index.css` - Global styles and utilities

## 🧩 Key Components

- **Card** - Reusable card component
- **Table** - Data table component
- **StockCard** - Stock display card with sparkline
- **PortfolioList** - Portfolio holdings list
- **BuySellModal** - Trading modal
- **PriceChart** - Price history chart
- **ToastProvider** - Notification system

## 🔄 State Management

- **AuthContext** - Authentication state
- **PortfolioContext** - Portfolio and trading state
- **Custom Hooks** - `useStocks`, `usePortfolio`, `useToast`

## 🚦 Routing

Protected routes require authentication:
- `/dashboard` - Main dashboard
- `/portfolio` - Portfolio view
- `/market` - Market browser
- `/competitions` - Competitions
- `/tutorials` - Tutorials
- `/login` - Login page

## 📈 API Integration

The app includes a mock API layer. To connect to a real backend:

1. Update `src/api/client.ts` with your API base URL
2. Replace mock handlers in `src/api/*.ts` with real API calls
3. Update environment variables

## 🧪 Testing Strategy

- Unit tests for components
- Integration tests for user flows
- Test coverage for critical paths

Example test: `src/components/__tests__/StockCard.test.tsx`

## 🚀 CI/CD

GitHub Actions workflow (`.github/workflows/frontend-ci.yml`):
- Runs on push to main
- Lints code
- Runs tests
- Builds application
- Uploads artifacts

## 📚 Further Development

### Potential Enhancements

1. **Real-time Data**: Integrate WebSocket for live price updates
2. **Advanced Charts**: Add technical indicators and drawing tools
3. **Portfolio Analytics**: Add performance metrics and analytics
4. **Social Features**: Share trades, follow other traders
5. **Mobile App**: React Native version
6. **Backend Integration**: Connect to real trading API
7. **Advanced Orders**: Limit orders, stop-loss, etc.
8. **News Integration**: Stock news and market updates
9. **Watchlists**: Custom watchlists with alerts
10. **Paper Trading**: More realistic trading simulation

### Code Quality

- ESLint for code linting
- Prettier for code formatting
- TypeScript for type safety
- Commit message guidelines (see `COMMIT_GUIDELINES.md`)

## 📄 License

MIT License

## 👥 Contributing

1. Follow commit message guidelines
2. Write tests for new features
3. Ensure all tests pass
4. Update documentation as needed

## 🐛 Known Issues

- Mock data is static (prices update with slight randomization)
- No real backend integration
- Authentication is mock-based

## 📞 Support

For issues and questions, please open an issue on GitHub.

---

Built with ❤️ using React + TypeScript + Vite


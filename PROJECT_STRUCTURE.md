# Project Structure

```
virtual-stock-trading-app/
├── .github/
│   └── workflows/
│       └── frontend-ci.yml          # CI/CD pipeline
├── public/
│   └── vite.svg                     # Favicon
├── scripts/
│   └── seedMockData.ts              # Seed data generator
├── src/
│   ├── api/
│   │   ├── auth.ts                  # Authentication API
│   │   ├── client.ts                # Axios client configuration
│   │   ├── mockData.ts              # Mock data definitions
│   │   ├── portfolio.ts             # Portfolio API
│   │   └── stocks.ts                 # Stocks API
│   ├── assets/                      # Static assets
│   ├── components/
│   │   ├── __tests__/
│   │   │   └── StockCard.test.tsx   # StockCard component tests
│   │   ├── BuySellModal.tsx         # Trading modal
│   │   ├── Card.tsx                 # Reusable card component
│   │   ├── Footer.tsx                # Footer component
│   │   ├── Header.tsx                # Header with navigation
│   │   ├── PortfolioList.tsx        # Portfolio holdings list
│   │   ├── PriceChart.tsx            # Recharts price chart
│   │   ├── PrivateRoute.tsx          # Protected route wrapper
│   │   ├── StockCard.tsx             # Stock display card
│   │   ├── Table.tsx                 # Data table component
│   │   └── ToastProvider.tsx         # Toast notification system
│   ├── contexts/
│   │   ├── AuthContext.tsx           # Authentication context
│   │   └── PortfolioContext.tsx      # Portfolio state context
│   ├── hooks/
│   │   ├── useStocks.ts              # Stocks data hook with polling
│   │   └── useToast.ts               # Toast notification hook
│   ├── pages/
│   │   ├── Competitions.tsx          # Competitions page
│   │   ├── Dashboard.tsx             # Main dashboard
│   │   ├── Login.tsx                 # Login page
│   │   ├── Market.tsx                # Market browser
│   │   ├── Portfolio.tsx             # Portfolio page
│   │   └── Tutorials.tsx             # Tutorials page
│   ├── styles/
│   │   └── index.css                 # Global styles + Tailwind
│   ├── tests/
│   │   └── setup.ts                  # Test setup
│   ├── types/
│   │   └── index.ts                  # TypeScript type definitions
│   ├── utils/
│   │   ├── constants.ts              # App constants
│   │   └── format.ts                 # Formatting utilities
│   ├── App.tsx                       # Main app component
│   ├── main.tsx                      # Entry point
│   └── vite-env.d.ts                 # Vite type definitions
├── .eslintrc.cjs                     # ESLint configuration
├── .gitignore                        # Git ignore rules
├── .prettierrc                       # Prettier configuration
├── COMMIT_GUIDELINES.md              # Commit message guidelines
├── Dockerfile                        # Multi-stage Docker build
├── jest.config.js                    # Jest configuration
├── nginx.conf                        # Nginx configuration
├── package.json                      # Dependencies and scripts
├── postcss.config.js                 # PostCSS configuration
├── PROJECT_STRUCTURE.md              # This file
├── README.md                         # Project documentation
├── tailwind.config.js                # TailwindCSS configuration
├── tsconfig.json                     # TypeScript configuration
├── tsconfig.node.json                # TypeScript node config
└── vite.config.ts                    # Vite configuration
```

## Key Directories

### `/src/api`
API client and mock handlers for stocks, portfolio, and authentication.

### `/src/components`
Reusable UI components including cards, tables, modals, and charts.

### `/src/contexts`
React contexts for global state management (authentication and portfolio).

### `/src/hooks`
Custom React hooks for stocks data polling and toast notifications.

### `/src/pages`
Page components for each route in the application.

### `/src/utils`
Utility functions for formatting and constants.

### `/scripts`
Utility scripts like seed data generation.

## File Count Summary

- **Configuration Files**: 12
- **Source Files**: 40+
- **Test Files**: 2
- **Documentation**: 3


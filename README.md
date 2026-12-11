# MUI-One 🏢

Centralized portal untuk monitoring dan management company systems dengan role-based access, real-time financial dashboard untuk director, dan server monitoring untuk admin IT.

## 📋 Features

### For Director
- 💰 Financial Dashboard (Real-time)
  - Revenue metrics (Invoicing)
  - Spending metrics (Procurement)
  - Asset management overview
  - HR/Workload indicators
  - Cash flow monitoring
- 🔴 Real-time alerts dengan WebSocket
- 📊 Interactive charts & KPI cards

### For Admin IT
- ✅ All Director features PLUS
- 🖥️ Server Monitoring Dashboard
  - CPU, Memory, Disk usage
  - Database performance
  - API response times
  - Network monitoring
- 🚨 Real-time alerts dengan blinking cards + sound notification
- 📋 Alert history & logs

### For Regular Users
- 🗂️ Unified menu navigation
- 🔐 Single sign-on (SSO)
- 👥 Role-based access control (RBAC)
  - HR Staff → HRIS only
  - Finance → Procurement & Invoicing
  - Manager → Limited view across all
  - Admin → Full access

## 🏗️ Project Structure

```
MUI-One/
├── server/                    # Express.js Backend
│   ├── index.js              # Main server file
│   ├── package.json
│   ├── .env.example
│   ├── middleware/           # Auth, error handling
│   ├── routes/               # API routes
│   ├── services/             # Business logic
│   ├── controllers/          # Request handlers
│   ├── models/               # Database models
│   └── utils/                # Helper functions
│
├── client/                    # React Frontend
│   ├── src/
│   │   ├── components/       # Reusable components
│   │   │   ├── Sidebar.jsx
│   │   │   ├── Header.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── KPICard.jsx
│   │   │   └── Charts/
│   │   ├── pages/            # Page components
│   │   │   ├── Login.jsx
│   │   │   ├── DirectorDashboard.jsx
│   │   │   ├── AdminDashboard.jsx
│   │   │   └── NotAuthorized.jsx
│   │   ├── services/         # API & WebSocket
│   │   │   ├── authService.js
│   │   │   ├── apiClient.js
│   │   │   ├── socketService.js
│   │   │   └── metricsService.js
│   │   ├── hooks/            # Custom hooks
│   │   │   ├── useAuth.js
│   │   │   ├── useUserRole.js
│   │   │   └── useMetrics.js
│   │   ├── stores/           # State management (Zustand)
│   │   │   ├── authStore.js
│   │   │   └── metricsStore.js
│   │   ├── utils/
│   │   │   ├── permissions.js
│   │   │   ├── alerts.js
│   │   │   └── constants.js
│   │   ├── styles/
│   │   │   └── globals.css
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── package.json
│
├── docs/                      # Documentation
│   └── API.md
│
├── logs/                      # Application logs
├── .gitignore
├── package.json              # Root package.json (optional for monorepo)
└── README.md                 # This file
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ LTS
- PostgreSQL 12+
- Git

### Installation

1. **Clone repository**
```bash
git clone https://github.com/TheProject-AII/MUI-One.git
cd MUI-One
```

2. **Setup Backend**
```bash
cd server
cp .env.example .env
# Edit .env dengan config yang sesuai
npm install
npm run dev
```

3. **Setup Frontend** (di terminal lain)
```bash
cd client
npm install
npm run dev
```

4. **Access**
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000
- WebSocket: ws://localhost:5000

## 🔐 Authentication & Authorization

### Default Roles
- **Director**: Financial dashboard only
- **Admin IT**: Financial + Server monitoring
- **Manager**: Limited view
- **Finance**: Procurement & Invoicing
- **HR Staff**: HRIS only

### JWT Flow
```
1. User login di portal
2. Backend validate credentials → generate JWT
3. Frontend store token (localStorage/sessionStorage)
4. Frontend attach token ke setiap request (Bearer token)
5. Backend validate token → return data
6. If expired → refresh token atau redirect ke login
```

## 📡 Real-time Monitoring (WebSocket)

### Client-side
```javascript
import { connectSocket } from './services/socketService';

const socket = connectSocket();

// Subscribe to metrics
socket.emit('subscribe-monitoring', { metrics: ['cpu', 'memory', 'disk'] });

// Listen for updates
socket.on('metrics-update', (data) => {
  console.log('CPU:', data.cpu);
  console.log('Memory:', data.memory);
});

// Listen for alerts
socket.on('alert', (alert) => {
  if (alert.severity === 'critical') {
    playAlertSound();
    blinkCard(alert.type);
  }
});
```

## 🚨 Alert System

### Alert Thresholds
- CPU: ⚠️ 80% (warning) | 🔴 95% (critical)
- Memory: ⚠️ 85% (warning) | 🔴 95% (critical)
- Disk: ⚠️ 80% (warning) | 🔴 90% (critical)
- Database: ⚠️ 85% (warning) | 🔴 90% (critical)

### Alert Behavior
1. Card blink merah (animation)
2. Sound notification (beep/alarm)
3. Alert badge show % anomaly
4. Alert logged di history

## 📊 Integration dengan Existing Systems

### APIs to Connect
- HRIS API → `http://hris-api.example.com`
- Procurement API → `http://procurement-api.example.com`
- Invoicing API → `http://invoicing-api.example.com`
- Asset API → `http://asset-api.example.com`

### Environment Variables
Update `.env` file dengan API endpoints yang sesuai.

## 🛠️ Development

### Available Scripts

**Backend**
```bash
npm run dev      # Start with nodemon (auto-reload)
npm run start    # Start production server
npm run test     # Run tests
```

**Frontend**
```bash
npm run dev      # Start dev server dengan hot reload
npm run build    # Build untuk production
npm run preview  # Preview production build
```

## 📦 Deployment

### Backend Deployment (VPS)
```bash
# Di server
git clone https://github.com/TheProject-AII/MUI-One.git
cd MUI-One/server
npm install --production
cp .env.example .env
# Edit .env dengan production values
npm run start    # atau gunakan PM2
```

### Frontend Deployment
```bash
cd client
npm run build
# Upload dist/ ke web server / CDN
```

### Using PM2
```bash
npm install -g pm2
pm2 start server/index.js --name "MUI-One"
pm2 save
pm2 startup
```

## 📝 API Documentation

Lihat [API.md](./docs/API.md) untuk lengkap API documentation.

## 🤝 Contributing

1. Create feature branch (`git checkout -b feature/amazing-feature`)
2. Commit changes (`git commit -m 'Add amazing feature'`)
3. Push to branch (`git push origin feature/amazing-feature`)
4. Open Pull Request

## 📄 License

MIT License - lihat LICENSE file untuk details.

## 👥 Authors

- TheProject-AII Team

---

**Last Updated:** 2026-12-11

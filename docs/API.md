# Central Portal API Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication
All endpoints (except `/auth/login`) require JWT token in Authorization header:
```
Authorization: Bearer <token>
```

---

## Endpoints

### Authentication

#### POST `/auth/login`
Login with credentials to get JWT token

**Request:**
```json
{
  "username": "director",
  "password": "password123"
}
```

**Response:**
```json
{
  "token": "eyJhbGc...",
  "user": {
    "id": "1",
    "username": "director",
    "name": "John Director",
    "role": "DIRECTOR",
    "email": "director@example.com"
  }
}
```

#### POST `/auth/refresh`
Refresh expired JWT token

**Request:**
```json
{
  "refreshToken": "eyJhbGc..."
}
```

**Response:**
```json
{
  "token": "eyJhbGc..."
}
```

---

### Metrics

#### GET `/metrics/system`
Get current system metrics (CPU, Memory, Disk)

**Response:**
```json
{
  "cpu": 45.3,
  "memory": 62.1,
  "disk": 71.5,
  "uptime": 86400,
  "timestamp": "2026-12-11T08:51:00Z"
}
```

**Alert Thresholds:**
- CPU: 80% (warning) | 95% (critical)
- Memory: 85% (warning) | 95% (critical)
- Disk: 80% (warning) | 90% (critical)

---

#### GET `/metrics/financial`
Get financial metrics from integrated systems

**Response:**
```json
{
  "revenue": {
    "total": 5000000000,
    "trend": 12.5,
    "mtd": 2500000000
  },
  "spending": {
    "total": 2000000000,
    "trend": -5.2,
    "mtd": 900000000
  },
  "invoicing": {
    "outstanding": 500000000,
    "collection_rate": 85.3
  },
  "budget": {
    "utilization": 65.4
  },
  "timestamp": "2026-12-11T08:51:00Z"
}
```

---

#### GET `/metrics/all`
Get combined system and financial metrics

**Response:**
```json
{
  "system": { ... },
  "revenue": { ... },
  "spending": { ... },
  "invoicing": { ... },
  "budget": { ... },
  "hr": {
    "employees": 250,
    "attendance": 92.5
  },
  "timestamp": "2026-12-11T08:51:00Z"
}
```

---

## WebSocket Events

### Connection
```javascript
const socket = io('http://localhost:5000');
```

### Subscribe to Metrics
```javascript
// Client sends
socket.emit('subscribe-monitoring', {
  metrics: ['cpu', 'memory', 'disk']
});

// Server responds with updates every 5 seconds
socket.on('metrics-update', (data) => {
  console.log('CPU:', data.cpu);
  console.log('Memory:', data.memory);
});

// Server sends alerts when threshold exceeded
socket.on('alert', (alert) => {
  if (alert.severity === 'CRITICAL') {
    playAlertSound();
    blinkCard(alert.type);
  }
});
```

### Unsubscribe
```javascript
socket.emit('unsubscribe-monitoring');
```

---

## Alert Structure

```json
{
  "id": "cpu-critical",
  "severity": "CRITICAL",
  "type": "cpu",
  "title": "CPU Critical Alert",
  "message": "CPU usage is 97.5%",
  "value": 97.5,
  "threshold": 95,
  "timestamp": "2026-12-11T08:51:00Z"
}
```

**Severity Levels:**
- CRITICAL: Threshold exceeded significantly
- WARNING: Approaching threshold
- INFO: Informational alert

---

## Error Responses

**401 Unauthorized:**
```json
{
  "error": "No token provided"
}
```

**403 Forbidden:**
```json
{
  "error": "Insufficient permissions"
}
```

**500 Server Error:**
```json
{
  "error": "Internal Server Error"
}
```

---

## Mock Credentials (Development Only)

| Username | Password | Role | Purpose |
|----------|----------|------|---------|
| director | password123 | DIRECTOR | Financial dashboard |
| admin | password123 | ADMIN | Server monitoring |
| hr | password123 | HR_STAFF | HRIS system |
| finance | password123 | FINANCE | Procurement & Invoicing |

---

## Integration with Existing Systems

### Environment Variables Required
```
HRIS_API_URL=http://hris-api.example.com
PROCUREMENT_API_URL=http://procurement-api.example.com
INVOICING_API_URL=http://invoicing-api.example.com
ASSET_API_URL=http://asset-api.example.com
```

### Expected API Contracts

**HRIS API:**
- `GET /api/employees` - Get employee count & data
- `GET /api/attendance` - Get attendance rate

**Procurement API:**
- `GET /api/spending` - Get spending metrics
- `GET /api/orders` - Get pending orders

**Invoicing API:**
- `GET /api/revenue` - Get revenue metrics
- `GET /api/invoices` - Get invoice data

---

## Development Notes

- All timestamps are in UTC (ISO 8601 format)
- Metrics update interval: 5 seconds (via WebSocket)
- API rate limit: TBD (implement in production)
- Database: PostgreSQL (setup required)
- Currently using mock data for development

---

**Last Updated:** 2026-12-11

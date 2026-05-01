# Scalable REST API with Authentication & Role-Based Access

A full-stack application featuring secure user authentication, JWT token handling, role-based access control, and CRUD operations with a React frontend dashboard.

## 📁 Project Structure

```
├── backend/
│   ├── src/
│   │   ├── config/          # Database & Swagger config
│   │   ├── controllers/     # Route handlers
│   │   ├── middleware/      # Auth, validation, error handling
│   │   ├── models/          # Mongoose schemas
│   │   ├── routes/v1/       # API v1 routes
│   │   ├── utils/           # Helper utilities
│   │   ├── validations/     # Input validators
│   │   └── server.js        # Express app entry
│   ├── package.json
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── App.jsx          # Main app with routing
│   │   ├── AuthContext.jsx  # Auth state management
│   │   ├── api.js           # API client
│   │   ├── Dashboard.jsx    # Protected dashboard
│   │   ├── Login.jsx        # Login page
│   │   ├── Register.jsx     # Registration page
│   │   ├── ProductForm.jsx  # Product create/edit form
│   │   ├── ProductList.jsx  # Product grid display
│   │   └── styles.css       # Global styles
│   └── package.json
└── README.md
```

## 🚀 Features

### Backend
- **User Authentication**: Registration & login with bcrypt password hashing
- **JWT Security**: Access + refresh token pattern
- **Role-Based Access**: `user` (read/create) and `admin` (full CRUD) roles
- **Product CRUD**: Create, Read, Update, Delete operations
- **API Versioning**: `/api/v1/` prefix for future extensibility
- **Input Validation**: express-validator with sanitization
- **Security**: Helmet, CORS, XSS protection, rate limiting, HPP
- **Error Handling**: Centralized error middleware with proper status codes
- **Pagination**: Server-side pagination for product listings
- **Swagger Docs**: Auto-generated API documentation

### Frontend
- **React SPA**: Built with Vite for fast development
- **Auth Flow**: Login/Register with JWT storage
- **Protected Routes**: Redirect unauthenticated users
- **Product Management**: Create, view, edit (admin), delete (admin)
- **Responsive UI**: Clean, modern dashboard design
- **Error/Success Messages**: Auto-dismissing notifications

## 🛠️ Setup Instructions

### Prerequisites
- Node.js >= 18
- MongoDB (local or Atlas)

### Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Create environment file
cp .env.example .env
# Edit .env with your configuration

# Start development server
npm run dev
```

The API will run at `http://localhost:5000`

### Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

The UI will run at `http://localhost:3000`

### Environment Variables (backend/.env)

```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/scalable-api
JWT_SECRET=your-super-secret-jwt-key-change-in-production
JWT_EXPIRES_IN=7d
JWT_REFRESH_SECRET=your-refresh-token-secret
JWT_REFRESH_EXPIRES_IN=30d
```

## 📚 API Documentation

### Swagger UI
Visit `http://localhost:5000/api-docs` when the backend is running.

### Endpoints

#### Authentication
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/api/v1/auth/register` | Public | Register new user |
| POST | `/api/v1/auth/login` | Public | Login user |
| POST | `/api/v1/auth/refresh` | Public | Refresh access token |
| GET | `/api/v1/auth/profile` | Authenticated | Get user profile |

#### Products
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/api/v1/products` | Authenticated | List all products (paginated) |
| GET | `/api/v1/products/:id` | Authenticated | Get product by ID |
| POST | `/api/v1/products` | Authenticated | Create new product |
| PUT | `/api/v1/products/:id` | Admin only | Update product |
| DELETE | `/api/v1/products/:id` | Admin only | Delete product |

### Example Requests

**Register:**
```bash
curl -X POST http://localhost:5000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","email":"john@example.com","password":"Pass123"}'
```

**Login:**
```bash
curl -X POST http://localhost:5000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"Pass123"}'
```

**Create Product:**
```bash
curl -X POST http://localhost:5000/api/v1/products \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{"name":"Laptop","description":"Gaming laptop","price":999.99,"category":"Electronics","stock":50}'
```

## 🗄️ Database Schema

### User
```javascript
{
  name: String (required, max 100 chars),
  email: String (required, unique, indexed),
  password: String (hashed, min 6 chars),
  role: Enum ['user', 'admin'] (default: 'user'),
  isActive: Boolean (default: true),
  createdAt: Date,
  updatedAt: Date
}
```

### Product
```javascript
{
  name: String (required, indexed),
  description: String,
  price: Number (required, min 0),
  category: String (required, indexed),
  stock: Number (required, min 0, default 0),
  createdBy: ObjectId (ref: User),
  createdAt: Date,
  updatedAt: Date
}
```

## 🔒 Security Features

| Feature | Implementation |
|---------|---------------|
| Password Hashing | bcrypt with salt rounds of 12 |
| JWT Tokens | Access (7d) + Refresh (30d) pattern |
| Rate Limiting | 100 requests per 15 minutes per IP |
| XSS Protection | xss-clean middleware |
| HTTP Headers | Helmet for security headers |
| CORS | Configured for frontend origin |
| Input Validation | express-validator with sanitization |
| HTTP Param Pollution | hpp middleware |
| Error Handling | No stack traces in production |

## 📈 Scalability Notes

### Current Architecture
The application follows a modular MVC pattern that supports horizontal scaling:

1. **Microservices Ready**: The route structure (`routes/v1/`) allows easy extraction of services. Each entity (auth, products) is isolated in its own controller/model pair.

2. **Database Scaling**:
   - MongoDB indexes on frequently queried fields (`email`, `category`)
   - Text search index on product name/description
   - Pagination prevents memory overload on large datasets
   - Can add read replicas for read-heavy workloads

3. **Caching Strategy** (Recommended additions):
   - **Redis** for session storage and rate limit counters
   - **Redis Cache** for frequently accessed products with TTL invalidation on updates
   - **CDN** for static frontend assets

4. **Load Balancing**:
   - Stateless JWT authentication enables horizontal pod scaling
   - No server-side sessions means any instance can handle any request
   - Use NGINX or cloud load balancer for traffic distribution

5. **Deployment Recommendations**:
   - Docker containers for consistent environments
   - Kubernetes/ECS for orchestration and auto-scaling
   - MongoDB Atlas for managed database with automatic failover
   - CI/CD pipeline for automated testing and deployment

6. **Monitoring & Logging**:
   - Add Winston/Pino for structured logging
   - Integrate with ELK stack or Datadog
   - Health check endpoint at `/api/health`
   - APM tools like New Relic for performance monitoring

7. **API Gateway Pattern**: For future growth, implement an API gateway (Kong, AWS API Gateway) for rate limiting, authentication offloading, and request routing.

## 🧪 Testing

```bash
cd backend
npm test
```

## 📄 License

MIT

## 👨‍💻 Author

Built for the Backend Developer Intern Assignment - Primetrade.ai

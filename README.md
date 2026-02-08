# Node.js Backend Kit

This repository is a production-oriented backend starter kit designed to accelerate development of SaaS, e-commerce, and admin-based applications.

It provides pre-structured patterns, reusable utilities, and optional integrations that can be enabled based on project needs.

## 🛠 **Installation & Setup**

### 1. **Clone the Repository**
```sh
git clone <repository_url>
cd nodejs-backend-kit
```

### 2. **Install Dependencies**
```sh
npm install
```

### 3. **Configure Environment Variables**
Copy the example environment file and update it with your own credentials:
```sh
cp .env.example .env
```
> **Note:** Update `MONGO_URI`, `JWT_SECRET`, and other keys in `.env` as needed.

### 4. **Run the Application**
- **Development Mode** (with auto-restart):
  ```sh
  npm run dev
  ```
- **Production Mode**:
  ```sh
  npm start
  ```

---

## ✅ **Core Dependencies (Phase 1)**

| Package        | Purpose                                                           |
| -------------- | ----------------------------------------------------------------- |
| `express`      | Web server framework — handles routing, middleware, API endpoints |
| `dotenv`       | Loads `.env` file into `process.env` — stores secrets & configs   |
| `cors`         | Enables cross-origin requests from frontend apps                  |
| `mongoose`     | ODM for MongoDB — defines schemas, queries, and relationships     |
| `jsonwebtoken` | Handles JWT tokens for login/authentication                       |
| `bcrypt`       | Securely hashes and verifies passwords                            |
| `morgan`       | Logs API requests in the console (e.g., method, status, URL)      |

---

## 🔒 **Authentication & RBAC (Phase 2)**

| Package               | Purpose                                                      |
| --------------------- | ------------------------------------------------------------ |
| `cookie-parser`       | Parses cookies in HTTP requests — useful for storing tokens  |
| `uuid`                | Generates unique IDs (e.g., for OTPs, file names, orders)    |
| `express-rate-limit`  | Limits number of API calls per IP — protects login endpoints |
| `google-auth-library` | Verifies Google login tokens — used in social login (Google) |

---

## 🛒 **Orders, Products, Payments (Phase 3)**

| Package    | Purpose                                                |
| ---------- | ------------------------------------------------------ |
| `razorpay` | Official Razorpay SDK — create orders, verify payments |
| `shortid`  | Generates short, unique IDs for orders or slugs        |
| `stripe`   | Stripe SDK — optional alternative to Razorpay          |

---

## 📊 **Dashboard, Charts, Reports (Phase 4)**

| Package   | Purpose                                             |
| --------- | --------------------------------------------------- |
| `exceljs` | Generates `.xlsx` Excel reports from data           |
| `pdfkit`  | Creates custom PDFs (e.g., invoices, order reports) |
| `moment`  | Date/time formatting — used in stats and reports    |

---

## 🚀 **Optional Integrations & Extensible Modules**

> **Note:** These modules are included as ready-to-use integrations and can be enabled or removed depending on project requirements.

### File Uploads

| Package              | Purpose                                             |
| -------------------- | --------------------------------------------------- |
| `multer`             | Middleware for handling file uploads (images, docs) |
| `sharp`              | Resize, compress, convert images (e.g., thumbnails) |
| `@aws-sdk/client-s3` | AWS SDK to upload/download files from S3 buckets    |
| `firebase-admin`     | Firebase SDK for storage, push notifications, auth  |

### Notifications

| Package      | Purpose                                                  |
| ------------ | -------------------------------------------------------- |
| `nodemailer` | Sends emails (SMTP + HTML templates)                     |
| `twilio`     | Sends SMS or WhatsApp messages                           |
| `web-push`   | Enables web push notifications to browsers (PWA support) |

### Real-Time & Background Jobs

> **Note:** Background jobs and caching modules are optional and designed to be enabled only when Redis is available.

| Package     | Purpose                                                            |
| ----------- | ------------------------------------------------------------------ |
| `socket.io` | WebSocket framework for real-time events (chat, dashboard updates) |
| `bull`      | Job queue library to process tasks in background                   |
| `ioredis`   | Redis client — used for caching, queues, pub/sub messaging         |

---

## 🧪 **Dev Tools & Quality**

| Package    | Purpose                                                       |
| ---------- | ------------------------------------------------------------- |
| `nodemon`  | Auto-restarts server on code changes — ideal for dev workflow |
| `eslint`   | Linting rules for consistent JS code                          |
| `prettier` | Auto-formats your code (spacing, line breaks, semicolons)     |

---

## ✅ Summary Table by Feature Set

| Feature Set        | Key Packages Used                                                       |
| ------------------ | ----------------------------------------------------------------------- |
| Express Server     | `express`, `dotenv`, `cors`, `morgan`                                   |
| Auth & RBAC        | `jsonwebtoken`, `bcrypt`, `cookie-parser`, `express-rate-limit`, `uuid` |
| DB Layer (MongoDB) | `mongoose`                                                              |
| Payments           | `razorpay`, `stripe`, `shortid`                                         |
| Charts & Reports   | `exceljs`, `pdfkit`, `moment`                                           |
| File Uploads       | `multer`, `sharp`, `@aws-sdk/client-s3`, `firebase-admin`               |
| Notifications      | `nodemailer`, `twilio`, `web-push`                                      |
| Realtime & Jobs    | `socket.io`, `bull`, `ioredis`                                          |
| Dev Tools          | `nodemon`, `eslint`, `prettier`                                         |

---

## 📂 **Project Structure**

```
nodejs-backend-kit/
├── src/
│ ├── constants/               # 🔥 NEW: Centralized constants
│ │ ├── httpStatus.js          # All HTTP status codes
│ │ ├── roles.js               # User roles (ADMIN, USER, etc.)
│ │ ├── messages.js            # Success/error messages
│ │ └── regex.js               # Regex patterns (email, phone, etc.)
│ │
│ ├── helpers/                 # 🔥 NEW: Generic helpers
│ │ ├── catchAsync.js          # Wraps async/await errors
│ │ ├── pick.js                # Select specific keys from object
│ │ ├── apiFeatures.js         # Filtering, pagination, sorting engine
│ │ ├── slugify.js             # Converts text to URL-safe slugs
│ │ └── otp.js                 # OTP generation/validation
│ │
│ ├── validators/              # 🔥 NEW: Request validation schemas
│ │ ├── user.validator.js      # Joi/Zod schema for users
│ │ ├── order.validator.js
│ │ ├── product.validator.js
│ │ └── auth.validator.js
│ │
│ ├── shared/                  # 🔥 NEW: Shared utilities/services
│ │ ├── token.service.js       # Access/refresh/OTP token logic
│ │ ├── email.templates.js     # Dynamic HTML templates
│ │ ├── pdf.templates.js       # Reusable invoice/report templates
│ │ └── logger.js              # Shared logger wrapper
│ │
│ ├── config/                  # Core configurations
│ │ ├── db.js                  # DB connection (Prisma/Mongoose)
│ │ ├── env.js                 # Environment variables loader
│ │ ├── logger.js              # Winston logger setup
│ │ ├── payment.config.js      # Razorpay, Stripe keys
│ │ ├── upload.config.js       # AWS S3/Firebase config
│ │ └── cache.config.js        # Redis cache setup
│ │
│ ├── controllers/             # Split controllers
│ │ ├── admin/                 # Admin side controllers
│ │ │ ├── admin.auth.controller.js
│ │ │ ├── admin.user.controller.js
│ │ │ ├── admin.product.controller.js
│ │ │ ├── admin.order.controller.js
│ │ │ ├── admin.dashboard.controller.js # KPIs + chart data
│ │ │ └── admin.report.controller.js    # PDF, CSV, Excel exports
│ │ │
│ │ ├── web/                   # Web/App side controllers
│ │ │ ├── web.auth.controller.js
│ │ │ ├── web.user.controller.js
│ │ │ ├── web.product.controller.js
│ │ │ └── web.order.controller.js
│ │ │
│ │ └── shared/                # Common controllers (used by both)
│ │     ├── file.controller.js
│ │     ├── notification.controller.js
│ │     └── crud.controller.js # Generic CRUD generator
│ │
│ ├── middlewares/
│ │ ├── auth.middleware.js     # JWT + role check
│ │ ├── role.middleware.js     # RBAC
│ │ ├── error.middleware.js    # Central error handler
│ │ ├── validate.middleware.js # Joi/Zod input validation
│ │ └── rateLimiter.middleware.js # API rate limit
│ │
│ ├── models/                  # DB Models (Prisma or Mongoose)
│ │ ├── user.model.js
│ │ ├── order.model.js
│ │ ├── product.model.js
│ │ ├── payment.model.js
│ │ └── notification.model.js
│ │
│ ├── routes/                  # Routes split into admin/web
│ │ ├── admin/
│ │ │ ├── admin.auth.routes.js
│ │ │ ├── admin.user.routes.js
│ │ │ ├── admin.product.routes.js
│ │ │ ├── admin.order.routes.js
│ │ │ ├── admin.dashboard.routes.js
│ │ │ └── admin.report.routes.js
│ │ │
│ │ ├── web/
│ │ │ ├── web.auth.routes.js
│ │ │ ├── web.user.routes.js
│ │ │ ├── web.product.routes.js
│ │ │ └── web.order.routes.js
│ │ │
│ │ └── index.js               # Auto-load all routes
│ │
│ ├── services/                # Reusable business logic
│ │ ├── payment.service.js     # Razorpay/Stripe/COD
│ │ ├── email.service.js       # Nodemailer with templates
│ │ ├── sms.service.js         # Twilio
│ │ ├── push.service.js        # FCM/OneSignal
│ │ ├── report.service.js      # Generate PDF, Excel
│ │ └── upload.service.js      # Local/AWS/Firebase
│ │
│ ├── utils/                   # Helpers and common logic
│ │ ├── response.js            # Response.success, .error
│ │ ├── pagination.js          # Paginate results
│ │ ├── chart.utils.js         # Format data for dashboard charts
│ │ ├── date.utils.js          # Date ranges, time utilities
│ │ └── crypto.utils.js        # Password hash, token signing
│ │
│ ├── analytics/               # Dashboard-specific data
│ │ ├── sales.stats.js         # Sales aggregation
│ │ ├── user.stats.js          # User growth stats
│ │ ├── product.stats.js       # Top products
│ │ └── dashboard.builder.js   # Prepare charts (bar, pie, line)
│ │
│ ├── jobs/                    # Background jobs
│ │ ├── email.job.js           # Queue email sending
│ │ └── report.job.js          # Schedule report generation
│ │
│ ├── app.js                   # Express app setup
│ └── server.js                # Server entry point
│
├── prisma/                    # Prisma schema (if SQL)
│ └── schema.prisma
│
├── tests/                     # Unit & integration tests
├── public/                    # Static files
├── .env                       # Environment variables
├── package.json
└── README.md
```

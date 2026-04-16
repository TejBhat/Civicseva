civicseva-backend/
│
├── src/
│   ├── config/                        # App-wide configuration
│   │   ├── db.ts                      # MongoDB/PostgreSQL connection setup
│   │   ├── env.ts                     # Validates + exports all env variables
│   │   ├── cors.ts                    # CORS origins (web + mobile allowed)
│   │   ├── storage.ts                 # Cloudinary/S3 bucket config for images
│   │   └── firebase.ts                # Firebase Admin SDK (for push notifications)
│   │
│   ├── modules/                       # Feature-based modular architecture
│   │   │
│   │   ├── auth/                      # Authentication & authorization
│   │   │   ├── auth.routes.ts         # POST /auth/register, /login, /otp, /refresh
│   │   │   ├── auth.controller.ts     # Handles request/response for auth routes
│   │   │   ├── auth.service.ts        # Business logic — OTP, JWT, session
│   │   │   ├── auth.middleware.ts     # verifyToken middleware used across app
│   │   │   └── auth.types.ts          # RegisterDTO, LoginDTO, OtpDTO types
│   │   │
│   │   ├── users/                     # Citizen user management
│   │   │   ├── users.routes.ts        # GET/PATCH /users/me, /users/:id
│   │   │   ├── users.controller.ts    # Profile fetch, update, delete handlers
│   │   │   ├── users.service.ts       # User CRUD logic, avatar upload
│   │   │   ├── users.model.ts         # User schema (name, phone, city, role)
│   │   │   └── users.types.ts         # UserRole: citizen | authority | admin
│   │   │
│   │   ├── issues/                    # Core feature — civic issue reports
│   │   │   ├── issues.routes.ts       # Full CRUD + filter/search routes
│   │   │   ├── issues.controller.ts   # Create, list, detail, update, delete
│   │   │   ├── issues.service.ts      # Business logic, status transitions
│   │   │   ├── issues.model.ts        # Issue schema (see fields below)
│   │   │   ├── issues.validator.ts    # Zod/Joi validation for report creation
│   │   │   └── issues.types.ts        # IssueType, IssueStatus, IssuePriority
│   │   │
│   │   ├── comments/                  # Authority ↔ citizen communication
│   │   │   ├── comments.routes.ts     # POST/GET /issues/:id/comments
│   │   │   ├── comments.controller.ts # Add comment, list thread handlers
│   │   │   ├── comments.service.ts    # Comment creation, authority replies
│   │   │   └── comments.model.ts      # Comment schema (issueId, author, text)
│   │   │
│   │   ├── notifications/             # Push + in-app notification system
│   │   │   ├── notifications.routes.ts     # GET /notifications, PATCH read
│   │   │   ├── notifications.controller.ts # List and mark-read handlers
│   │   │   ├── notifications.service.ts    # Send FCM push via Firebase Admin
│   │   │   └── notifications.model.ts      # Notification schema + read status
│   │   │
│   │   ├── authorities/               # Municipal authority accounts + dashboard
│   │   │   ├── authorities.routes.ts       # Dashboard data, ward management
│   │   │   ├── authorities.controller.ts   # Stats, assign issue, update status
│   │   │   ├── authorities.service.ts      # Resolution workflow, reporting logic
│   │   │   └── authorities.model.ts        # Authority schema (ward, department)
│   │   │
│   │   └── upload/                    # Image/file upload handling
│   │       ├── upload.routes.ts       # POST /upload/image
│   │       ├── upload.controller.ts   # Receives file, calls service
│   │       └── upload.service.ts      # Streams to Cloudinary/S3, returns URL
│   │
│   ├── shared/                        # Shared utilities across all modules
│   │   ├── middlewares/
│   │   │   ├── errorHandler.ts        # Global error handler middleware
│   │   │   ├── rateLimiter.ts         # Per-IP rate limiting (express-rate-limit)
│   │   │   ├── roleGuard.ts           # Checks citizen | authority | admin role
│   │   │   └── requestLogger.ts       # Logs method, path, status, response time
│   │   │
│   │   ├── utils/
│   │   │   ├── ApiResponse.ts         # Standard { success, data, message } wrapper
│   │   │   ├── ApiError.ts            # Custom error class with status codes
│   │   │   ├── generateOtp.ts         # 6-digit OTP generator + expiry
│   │   │   ├── sendSms.ts             # Twilio/MSG91 SMS sender for OTP delivery
│   │   │   ├── paginate.ts            # Cursor/offset pagination helper
│   │   │   └── geocode.ts             # Reverse geocode lat/lng → area name
│   │   │
│   │   └── types/
│   │       ├── express.d.ts           # Extends Express Request with req.user
│   │       └── common.ts              # Shared PaginatedResponse, ApiMeta types
│   │
│   ├── jobs/                          # Background tasks and scheduled jobs
│   │   ├── escalation.job.ts          # Auto-escalates issues unresolved > 7 days
│   │   ├── digest.job.ts              # Weekly summary email to authorities
│   │   └── cleanup.job.ts             # Deletes orphaned images from storage
│   │
│   ├── app.ts                         # Express app setup — routes, middleware mount
│   └── server.ts                      # Entry point — starts HTTP server on port
│
├── prisma/                            # (If using PostgreSQL + Prisma ORM)
│   ├── schema.prisma                  # All models: User, Issue, Comment, Notif
│   └── migrations/                    # Auto-generated migration history
│
├── tests/                             # Automated tests
│   ├── unit/
│   │   ├── auth.service.test.ts       # OTP generation, JWT logic tests
│   │   ├── issues.service.test.ts     # Issue creation, status flow tests
│   │   └── utils.test.ts              # Paginate, geocode, OTP util tests
│   │
│   └── integration/
│       ├── auth.routes.test.ts        # Full login/register flow via supertest
│       └── issues.routes.test.ts      # Create → update → resolve flow tests
│
├── .env                               # Secret keys (never committed)
├── .env.example                       # Template showing all required env vars
├── .gitignore                         # node_modules, .env, dist ignored
├── nodemon.json                       # Dev server watch config
├── tsconfig.json                      # TypeScript strict mode config
├── package.json                       # Scripts: dev, build, start, test
└── README.md                          # Setup guide, API reference, env docs
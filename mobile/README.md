civicseva-mobile/
│
├── app/                          # Expo Router - all screens live here
│   ├── (auth)/                   # Auth group - unauthenticated screens
│   │   ├── _layout.tsx           # Auth stack layout (no bottom tabs)
│   │   ├── welcome.tsx           # Splash/onboarding screen (shown once)
│   │   ├── login.tsx             # Login with phone/email
│   │   ├── register.tsx          # Sign up screen
│   │   └── otp.tsx               # OTP verification screen
│   │
│   ├── (tabs)/                   # Main app - shown after login
│   │   ├── _layout.tsx           # Bottom tab bar layout
│   │   ├── index.tsx             # Home feed - all nearby reports
│   │   ├── report.tsx            # Report a new issue (camera + form)
│   │   ├── my-issues.tsx         # User's own submitted reports
│   │   └── profile.tsx           # Profile, settings, logout
│   │
│   ├── issue/
│   │   └── [id].tsx              # Dynamic issue detail + status timeline
│   │
│   ├── _layout.tsx               # Root layout (fonts, auth guard, providers)
│   └── +not-found.tsx            # 404 fallback screen
│
├── assets/                       # Static assets
│   ├── fonts/                    # Custom fonts (Poppins, Hind etc.)
│   ├── images/
│   │   ├── logo.png              # CivicSeva logo
│   │   ├── onboarding-1.png      # Onboarding illustration 1
│   │   ├── onboarding-2.png      # Onboarding illustration 2
│   │   └── onboarding-3.png      # Onboarding illustration 3
│   └── icons/                    # App icon, splash, adaptive icon
│
├── components/                   # Reusable UI components
│   ├── ui/                       # Base design system components
│   │   ├── Button.tsx            # Primary, secondary, ghost variants
│   │   ├── Input.tsx             # Styled text input with label + error
│   │   ├── Badge.tsx             # Status badges (Pending/Progress/Resolved)
│   │   ├── Card.tsx              # Base card with shadow and border
│   │   └── Loader.tsx            # Spinner / skeleton loader
│   │
│   ├── issue/                    # Issue-specific components
│   │   ├── IssueCard.tsx         # Issue card shown in the home feed
│   │   ├── IssueMap.tsx          # MapView showing issue pin location
│   │   ├── StatusTimeline.tsx    # Pending → In Progress → Resolved steps
│   │   ├── IssueTypeSelector.tsx # Grid to pick Pothole/Garbage/Water etc.
│   │   └── ImageUploader.tsx     # Camera + gallery picker with preview
│   │
│   ├── home/
│   │   ├── FilterBar.tsx         # Filter feed by issue type or status
│   │   └── StatsStrip.tsx        # Quick stats row at top of home feed
│   │
│   └── auth/
│       ├── OtpInput.tsx          # 6-box OTP entry component
│       └── SocialLoginButtons.tsx# Google / Apple sign-in buttons
│
├── constants/                    # App-wide constant values
│   ├── colors.ts                 # Orange, green, white — mirrors website palette
│   ├── issueTypes.ts             # Pothole, Garbage, Water, Streetlight configs
│   └── config.ts                 # API base URL, app version, timeouts
│
├── contexts/                     # React Context providers
│   ├── AuthContext.tsx           # User session, login/logout/token state
│   └── LocationContext.tsx       # Live GPS location available app-wide
│
├── hooks/                        # Custom React hooks
│   ├── useAuth.ts                # Access auth state + actions from context
│   ├── useLocation.ts            # Request + watch device GPS location
│   ├── useIssues.ts              # Fetch, filter, paginate issues from API
│   └── useCamera.ts             # Launch camera or gallery, return base64
│
├── services/                     # All external communication
│   ├── api.ts                    # Axios instance with base URL + auth headers
│   ├── authService.ts            # Login, register, OTP, refresh token calls
│   ├── issueService.ts           # Create, fetch, update issues via API
│   └── uploadService.ts          # Image upload to storage (S3/Cloudinary)
│
├── store/                        # Global state management (Zustand)
│   ├── authStore.ts              # Persisted user + token state
│   └── issueStore.ts             # Cached issues list + filters
│
├── types/                        # TypeScript interfaces and types
│   ├── issue.ts                  # Issue, IssueType, IssueStatus types
│   ├── user.ts                   # User, AuthUser, Profile types
│   └── api.ts                    # API response wrapper types
│
├── utils/                        # Pure helper functions
│   ├── formatDate.ts             # "2 hours ago", "Yesterday" etc.
│   ├── getStatusColor.ts         # Maps status → orange/yellow/green
│   └── validateForm.ts           # Login and report form validators
│
├── app.json                      # Expo app config (name, slug, icons)
├── babel.config.js               # Babel config with path aliases
├── tsconfig.json                 # TypeScript config with @ path alias
├── expo-env.d.ts                 # Expo TypeScript env declarations
└── package.json                  # Dependencies and scripts
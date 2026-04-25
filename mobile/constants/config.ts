const Config = {
  // ── API ──────────────────────────────────────────────
  // Replace with your actual backend URL before going to production
  API_BASE_URL: 'http://localhost:3000/api',

  API_TIMEOUT: 10000, // 10 seconds

  // ── App ──────────────────────────────────────────────
  APP_NAME: 'CivicSeva',
  APP_VERSION: '1.0.0',

  // ── Pagination ───────────────────────────────────────
  DEFAULT_PAGE_SIZE: 10,

  // ── OTP ──────────────────────────────────────────────
  OTP_LENGTH: 6,
  OTP_RESEND_TIMER: 30, // seconds

  // ── Image upload ─────────────────────────────────────
  MAX_IMAGE_SIZE_MB: 5,
  IMAGE_QUALITY: 0.8,

  // ── Location ─────────────────────────────────────────
  // How often to refresh nearby issues (ms)
  LOCATION_REFRESH_INTERVAL: 60000,

  // ── Support ──────────────────────────────────────────
  SUPPORT_EMAIL: 'support@civicseva.in',
  SUPPORT_PHONE: '+918012345678',
  PRIVACY_EMAIL: 'privacy@civicseva.in',
};

export default Config;
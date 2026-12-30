const bool = (value, fallback) => (value === undefined || value === '' ? fallback : value === 'true');

export const loadConfig = (env = process.env) => ({
  port: Number(env.API_PORT || 8787),
  host: env.API_HOST || '127.0.0.1',
  dataDir: env.DATA_DIR || './data',
  publicUrl: (env.PUBLIC_URL || 'https://westagentur.de').replace(/\/+$/, ''),
  backupKeepDays: Number(env.BACKUP_KEEP_DAYS || 14),
  rateLimit: {
    limit: Number(env.RATE_LIMIT_MAX || 5),
    windowMs: Number(env.RATE_LIMIT_WINDOW_MIN || 60) * 60_000,
  },
  smtp: {
    host: env.SMTP_HOST || '',
    port: Number(env.SMTP_PORT || 587),
    secure: bool(env.SMTP_SECURE, Number(env.SMTP_PORT) === 465),
    user: env.SMTP_USER || '',
    pass: env.SMTP_PASS || '',
  },
  mail: {
    from: env.MAIL_FROM || 'Westagentur <mail@westagentur.de>',
    to: env.MAIL_TO || 'mail@westagentur.de',
  },
  adminPassword: env.ADMIN_PASSWORD || '',
  // Central dashboard: manages enquiries and appointments through signed requests
  dashboardUrl: (env.DASHBOARD_URL ?? 'https://admin.westagentur.de').replace(/\/+$/, ''),
  secureCookies: bool(env.SECURE_COOKIES, true),
  vapiSecret: env.VAPI_WEBHOOK_SECRET || '',
  // Private Vapi API key for the website chat (never sent to the browser).
  vapiApiKey: env.VAPI_API_KEY || '',
  vapiAssistantId: env.VAPI_ASSISTANT_ID || '54f190b2-aeb9-4e8a-b4b6-6731b6db2601',
  googleReviewUrl: env.GOOGLE_REVIEW_URL || '',
  digestHour: Number(env.DIGEST_HOUR ?? 7),
});

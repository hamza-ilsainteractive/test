export default () => ({
  app: {
    port: parseInt(process.env.PORT || '3001', 10),
    name: 'auth-service',
  },
  firebase: {
    projectId: process.env.FIREBASE_PROJECT_ID,
    clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
    privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
  },
  loops: {
    apiKey: process.env.LOOPS_API_KEY,
    eventName: process.env.LOOPS_EVENT_NAME || 'email_verification',
  },
  database: {
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT || '5432', 10),
    username: process.env.DB_USER || 'postgres',
    password: process.env.DB_PASSWORD || 'postgres',
    name: process.env.DB_NAME || 'auth_service',
    schema: process.env.DB_SCHEMA || 'auth',
    ssl: process.env.DB_SSL === 'true',
  },
  pino: {
    level: process.env.LOG_LEVEL || 'info',
  },
});



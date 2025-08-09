export default () => ({
  app: { port: parseInt(process.env.PORT || '3004', 10), name: 'utils-service' },
  database: {
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT || '5432', 10),
    username: process.env.DB_USER || 'postgres',
    password: process.env.DB_PASSWORD || 'postgres',
    name: process.env.DB_NAME || 'utils_service',
    schema: process.env.DB_SCHEMA || 'utils',
    ssl: process.env.DB_SSL === 'true',
  },
  chatServiceUrl: process.env.CHAT_SERVICE_URL || 'http://localhost:3003',
});



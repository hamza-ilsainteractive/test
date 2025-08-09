export default () => ({
  app: { port: parseInt(process.env.PORT || '3005', 10), name: 'jobs-service' },
  database: {
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT || '5432', 10),
    username: process.env.DB_USER || 'postgres',
    password: process.env.DB_PASSWORD || 'postgres',
    name: process.env.DB_NAME || 'jobs_service',
    schema: process.env.DB_SCHEMA || 'jobs',
    ssl: process.env.DB_SSL === 'true',
  },
});



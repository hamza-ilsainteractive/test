export default () => ({
  app: { port: parseInt(process.env.PORT || '3003', 10), name: 'chat-service' },
  database: {
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT || '5432', 10),
    username: process.env.DB_USER || 'postgres',
    password: process.env.DB_PASSWORD || 'postgres',
    name: process.env.DB_NAME || 'chat_service',
    schema: process.env.DB_SCHEMA || 'chat',
    ssl: process.env.DB_SSL === 'true',
  },
  pusher: {
    appId: process.env.PUSHER_APP_ID,
    key: process.env.PUSHER_KEY,
    secret: process.env.PUSHER_SECRET,
    cluster: process.env.PUSHER_CLUSTER,
    useTLS: true,
  },
});



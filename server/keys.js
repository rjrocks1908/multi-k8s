module.exports = {
  pgUser: process.env.PGUSER || 'postgres',
  pgHost: process.env.PGHOST || 'postgres-cluster-ip-service',
  pgDatabase: process.env.PGDATABASE || 'postgres',
  pgPassword: process.env.PGPASSWORD || 'postgres',
  pgPort: process.env.PGPORT ? parseInt(process.env.PGPORT, 10) : 5432,
  redisHost: process.env.REDIS_HOST || 'redis-cluster-ip-service',
  redisPort: process.env.REDIS_PORT || '6379',
};

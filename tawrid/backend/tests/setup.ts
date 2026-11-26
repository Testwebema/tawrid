process.env.NODE_ENV = "test";
process.env.PORT = "4001";
process.env.DATABASE_URL = "postgresql://test:test@localhost:5432/tawrid_test?schema=public";
process.env.JWT_ACCESS_SECRET = "test_access_secret_that_is_longer_than_32_chars";
process.env.JWT_REFRESH_SECRET = "test_refresh_secret_that_is_longer_than_32_chars";
process.env.CORS_ORIGINS = "http://localhost:5173";

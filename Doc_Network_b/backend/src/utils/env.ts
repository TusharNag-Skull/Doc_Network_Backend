import dotenv from 'dotenv';

let loaded = false;
export function loadEnv() {
  if (!loaded) {
    dotenv.config();
    loaded = true;
  }
  return process.env as Record<string, string | undefined> & {
    NODE_ENV?: string;
    PORT?: string;
    DB_HOST?: string;
    DB_PORT?: string;
    DB_NAME?: string;
    DB_USER?: string;
    DB_PASSWORD?: string;
    JWT_SECRET?: string;
    JWT_EXPIRES_IN?: string;
    CORS_ORIGIN?: string;
    RATE_LIMIT_WINDOW_MS?: string;
    RATE_LIMIT_MAX?: string;
    UPLOAD_DIR?: string;
  };
}



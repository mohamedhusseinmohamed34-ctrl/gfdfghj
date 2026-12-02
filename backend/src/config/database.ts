import dotenv from "dotenv";
dotenv.config();

import { Pool } from "pg";

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL is missing. Copy .env.example to .env and configure it.");
}

const databaseUrl = new URL(process.env.DATABASE_URL);
const databaseName = decodeURIComponent(databaseUrl.pathname.replace(/^\\//, "") || "postgres");

if (!databaseUrl.username || !databaseUrl.password || !databaseName) {
  throw new Error("DATABASE_URL must include a username, password, and database name.");
}

export const pool = new Pool({
  user: decodeURIComponent(databaseUrl.username),
  password: decodeURIComponent(databaseUrl.password),
  host: process.env.DATABASE_HOST || databaseUrl.hostname,
  port: databaseUrl.port ? Number(databaseUrl.port) : 5432,
  database: databaseName,
  max: 3,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 10000,
  ssl: {
    ca: process.env.SUPABASE_CA_CERT,
    rejectUnauthorized: true
  }
});

pool.on("error", (error) => {
  console.error("Unexpected PostgreSQL pool error:", error.message);
});

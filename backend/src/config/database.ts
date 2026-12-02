import dotenv from "dotenv";
dotenv.config();

import { Pool } from "pg";

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL is missing. Copy .env.example to .env and configure it.");
}

const databaseUrl = new URL(process.env.DATABASE_URL);
const databaseName = decodeURIComponent(databaseUrl.pathname.slice(1) || "postgres");

if (!databaseUrl.username || !databaseUrl.password || !databaseName) {
  throw new Error("DATABASE_URL must include a username, password, and database name.");
}

const databaseHost = process.env.DATABASE_HOST || databaseUrl.hostname;
const configuredUser = decodeURIComponent(databaseUrl.username);

// Supabase shared poolers require the database role qualified with the project ref.
// For this project, the expected format is: khidma_backend.xywillevreriwzofvdrz
const projectRef = "xywillevreriwzofvdrz";
const projectSuffix = `.\u{0000}`;
const poolerUser = databaseHost.endsWith(".pooler.supabase.com")
  ? (configuredUser.endsWith(`.\u{0000}`) ? configuredUser : `${configuredUser}.${projectRef}`)
  : configuredUser;

export const pool = new Pool({
  user: poolerUser,
  password: decodeURIComponent(databaseUrl.password),
  host: databaseHost,
  port: databaseUrl.port ? Number(databaseUrl.port) : 5432,
  database: databaseName,
  // Vercel serverless functions should keep a very small per-instance pool.
  max: 1,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 10000,
  ssl: {
    ca: process.env.SUPABASE_CA_CERT,
    servername: databaseHost,
    rejectUnauthorized: true
  }
});

pool.on("error", (error) => {
  console.error("Unexpected PostgreSQL pool error:", error.message);
});

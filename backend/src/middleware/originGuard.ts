import dotenv from "dotenv";
dotenv.config();

import { Request, Response, NextFunction } from "express";

function getAllowedOrigins(): Set<string> {
  const origins = new Set(
    (process.env.FRONTEND_ORIGIN ?? "")
      .split(",")
      .map(origin => origin.trim())
      .filter(Boolean)
  );

  // Vercel provides the current deployment hostname without a protocol.
  // Allow only this exact deployment origin in addition to the configured
  // production frontend origin; do not allow arbitrary *.vercel.app origins.
  if (process.env.VERCEL_URL) {
    origins.add(`https://${process.env.VERCEL_URL}`);
  }

  return origins;
}

export function originGuard(req: Request, res: Response, next: NextFunction) {
  const mutating = ["POST", "PUT", "PATCH", "DELETE"].includes(req.method);
  if (!mutating) return next();

  const origin = req.get("origin");
  const allowedOrigins = getAllowedOrigins();

  if (allowedOrigins.size === 0) {
    return res.status(500).json({ message: "Server origin configuration is missing" });
  }

  if (origin && !allowedOrigins.has(origin)) {
    return res.status(403).json({ message: "Request origin is not allowed" });
  }

  return next();
}

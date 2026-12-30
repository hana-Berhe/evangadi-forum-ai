import express from "express";

/**
 * Builds the health router. `checkDatabase` is injected so the route can be
 * tested without a database; in the app it runs `SELECT 1`.
 *
 * GET /api/health → 200 { status: "ok", database: "up", uptime_s, timestamp }
 *                 → 503 { status: "degraded", database: "down", ... } when the
 *                   database query fails. Nothing else is revealed.
 */
export function createHealthRouter({ checkDatabase }) {
  const router = express.Router();

  router.get("/", async (req, res) => {
    let database = "up";
    try {
      await checkDatabase();
    } catch {
      database = "down";
    }
    const ok = database === "up";
    res.status(ok ? 200 : 503).json({
      status: ok ? "ok" : "degraded",
      database,
      uptime_s: Math.round(process.uptime()),
      timestamp: new Date().toISOString(),
    });
  });

  return router;
}

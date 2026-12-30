import { describe, test } from "node:test";
import assert from "node:assert/strict";
import express from "express";
import { createHealthRouter } from "../src/api/health/health.js";

async function request(router) {
  const app = express();
  app.use("/api/health", router);
  const server = app.listen(0);
  const { port } = server.address();
  try {
    const res = await fetch(`http://127.0.0.1:${port}/api/health`);
    return { status: res.status, body: await res.json() };
  } finally {
    server.close();
  }
}

describe("GET /api/health", () => {
  test("should report ok with the database up", async () => {
    const { status, body } = await request(
      createHealthRouter({ checkDatabase: async () => {} }),
    );
    assert.equal(status, 200);
    assert.equal(body.status, "ok");
    assert.equal(body.database, "up");
    assert.equal(typeof body.uptime_s, "number");
    assert.ok(!Number.isNaN(Date.parse(body.timestamp)));
  });

  test("should report degraded with 503 when the database check fails", async () => {
    const failing = async () => {
      throw new Error("connection refused");
    };
    const { status, body } = await request(
      createHealthRouter({ checkDatabase: failing }),
    );
    assert.equal(status, 503);
    assert.equal(body.status, "degraded");
    assert.equal(body.database, "down");
    assert.equal(body.error, undefined);
  });
});

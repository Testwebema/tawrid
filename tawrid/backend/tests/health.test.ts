import request from "supertest";
import { describe, expect, it, vi } from "vitest";
import { createApp } from "../src/app.js";

describe("health endpoints", () => {
  it("reports liveness without requiring a database connection", async () => {
    const app = createApp(vi.fn());
    const response = await request(app).get("/api/v1/health");

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ data: { status: "ok" } });
  });

  it("reports readiness when the database check succeeds", async () => {
    const app = createApp(vi.fn().mockResolvedValue(undefined));
    const response = await request(app).get("/api/v1/ready");

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ data: { status: "ready" } });
  });

  it("returns an explicit service error when the database check fails", async () => {
    const app = createApp(vi.fn().mockRejectedValue(new Error("connection refused")));
    const response = await request(app).get("/api/v1/ready");

    expect(response.status).toBe(503);
    expect(response.body).toEqual({
      error: {
        code: "DATABASE_UNAVAILABLE",
        message: "La base de données est indisponible.",
      },
    });
    expect(JSON.stringify(response.body)).not.toContain("connection refused");
  });
});

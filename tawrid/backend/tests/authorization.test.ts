import express from "express";
import request from "supertest";
import { describe, expect, it } from "vitest";
import { createAccessToken, verifyAccessToken } from "../src/auth/access-token.js";
import { Role } from "../src/generated/prisma/enums.js";
import { requireAuthentication } from "../src/middlewares/require-authentication.js";
import { requireRoles } from "../src/middlewares/require-roles.js";
import { errorHandler } from "../src/middlewares/error-handler.js";

const testUserId = "f5134e08-129d-4c33-8959-44f62d0db4be";

function createProtectedApp() {
  const app = express();
  app.get(
    "/seller",
    requireAuthentication,
    requireRoles(Role.FOURNISSEUR, Role.GROSSISTE),
    (request, response) => {
      response.json({ data: { userId: request.auth?.userId } });
    },
  );
  app.use(errorHandler);
  return app;
}

describe("access tokens and role authorization", () => {
  it("creates and verifies an access token for a known role", async () => {
    const token = await createAccessToken({ userId: testUserId, role: Role.FOURNISSEUR });

    await expect(verifyAccessToken(token)).resolves.toEqual({
      userId: testUserId,
      role: Role.FOURNISSEUR,
    });
  });

  it("rejects a token with an invalid signature", async () => {
    const token = await createAccessToken({ userId: testUserId, role: Role.RESTAURANT });
    const [header, payload, signature] = token.split(".");
    const signatureBytes = Buffer.from(signature, "base64url");
    signatureBytes[0] ^= 0xff;
    const tamperedToken = `${header}.${payload}.${signatureBytes.toString("base64url")}`;

    await expect(verifyAccessToken(tamperedToken)).rejects.toMatchObject({
      statusCode: 401,
      code: "INVALID_ACCESS_TOKEN",
    });
  });

  it("requires authentication on a protected route", async () => {
    const response = await request(createProtectedApp()).get("/seller");

    expect(response.status).toBe(401);
    expect(response.body.error.code).toBe("AUTHENTICATION_REQUIRED");
  });

  it("allows sellers and denies buyer roles on seller-only routes", async () => {
    const app = createProtectedApp();
    const sellerToken = await createAccessToken({
      userId: testUserId,
      role: Role.GROSSISTE,
    });
    const buyerToken = await createAccessToken({
      userId: testUserId,
      role: Role.RESTAURANT,
    });

    const allowed = await request(app)
      .get("/seller")
      .set("Authorization", `Bearer ${sellerToken}`);
    const denied = await request(app)
      .get("/seller")
      .set("Authorization", `Bearer ${buyerToken}`);

    expect(allowed.status).toBe(200);
    expect(allowed.body.data.userId).toBe(testUserId);
    expect(denied.status).toBe(403);
    expect(denied.body.error.code).toBe("FORBIDDEN");
  });
});

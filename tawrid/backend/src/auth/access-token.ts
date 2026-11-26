import { jwtVerify, SignJWT } from "jose";
import { z } from "zod";
import { Role } from "../generated/prisma/enums.js";
import { env } from "../config/env.js";
import { ApiError } from "../errors/api-error.js";

const accessTokenSchema = z.object({
  sub: z.string().uuid(),
  role: z.enum(Role),
  token_use: z.literal("access"),
});

export type AuthPrincipal = {
  userId: string;
  role: Role;
};

const accessTokenSecret = new TextEncoder().encode(env.JWT_ACCESS_SECRET);

export async function createAccessToken(principal: AuthPrincipal): Promise<string> {
  return new SignJWT({
    role: principal.role,
    token_use: "access",
  })
    .setProtectedHeader({ alg: "HS256", typ: "JWT" })
    .setSubject(principal.userId)
    .setIssuer("tawrid-api")
    .setAudience("tawrid-frontend")
    .setIssuedAt()
    .setExpirationTime("15m")
    .sign(accessTokenSecret);
}

export async function verifyAccessToken(token: string): Promise<AuthPrincipal> {
  try {
    const { payload } = await jwtVerify(token, accessTokenSecret, {
      algorithms: ["HS256"],
      issuer: "tawrid-api",
      audience: "tawrid-frontend",
    });
    const claims = accessTokenSchema.safeParse(payload);

    if (!claims.success) {
      throw new ApiError(401, "INVALID_ACCESS_TOKEN", "Le jeton d'accès est invalide.");
    }

    return {
      userId: claims.data.sub,
      role: claims.data.role,
    };
  } catch {
    throw new ApiError(401, "INVALID_ACCESS_TOKEN", "Le jeton d'accès est invalide.");
  }
}

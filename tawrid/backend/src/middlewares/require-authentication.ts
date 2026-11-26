import type { RequestHandler } from "express";
import { ApiError } from "../errors/api-error.js";
import { verifyAccessToken } from "../auth/access-token.js";

export const requireAuthentication: RequestHandler = async (request, _response, next) => {
  const authorization = request.get("authorization");
  const match = authorization?.match(/^Bearer ([^\s]+)$/i);

  if (!match) {
    next(new ApiError(401, "AUTHENTICATION_REQUIRED", "Authentification requise."));
    return;
  }

  try {
    request.auth = await verifyAccessToken(match[1]);
    next();
  } catch (error) {
    next(error);
  }
};

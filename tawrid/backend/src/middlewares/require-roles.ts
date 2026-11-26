import type { RequestHandler } from "express";
import type { Role } from "../generated/prisma/enums.js";
import { ApiError } from "../errors/api-error.js";

export function requireRoles(...allowedRoles: readonly Role[]): RequestHandler {
  return (request, _response, next) => {
    if (!request.auth) {
      next(new ApiError(401, "AUTHENTICATION_REQUIRED", "Authentification requise."));
      return;
    }

    if (!allowedRoles.includes(request.auth.role)) {
      next(new ApiError(403, "FORBIDDEN", "Vous n'êtes pas autorisé à accéder à cette ressource."));
      return;
    }

    next();
  };
}

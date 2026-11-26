import type { ErrorRequestHandler } from "express";
import { ApiError } from "../errors/api-error.js";

export const errorHandler: ErrorRequestHandler = (error, _request, response, _next) => {
  if (error instanceof ApiError) {
    if (error.statusCode >= 500) {
      console.error(`[api] ${error.code}: ${error.message}`);
    }

    response.status(error.statusCode).json({
      error: {
        code: error.code,
        message: error.message,
      },
    });
    return;
  }

  if (error instanceof SyntaxError && "body" in error) {
    response.status(400).json({
      error: {
        code: "INVALID_JSON",
        message: "Le corps de la requête contient un JSON invalide.",
      },
    });
    return;
  }

  console.error("[api] Erreur interne non traitée.");
  response.status(500).json({
    error: {
      code: "INTERNAL_SERVER_ERROR",
      message: "Une erreur interne est survenue.",
    },
  });
};

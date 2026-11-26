import type { RequestHandler } from "express";
import { ApiError } from "../errors/api-error.js";

export const notFoundHandler: RequestHandler = (request, _response, next) => {
  next(
    new ApiError(
      404,
      "ROUTE_NOT_FOUND",
      `La route ${request.method} ${request.path} n'existe pas.`,
    ),
  );
};

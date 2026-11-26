import type { AuthPrincipal } from "../auth/access-token.js";

declare global {
  namespace Express {
    interface Request {
      auth?: AuthPrincipal;
    }
  }
}

export {};

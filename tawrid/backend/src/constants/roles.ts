import { Role } from "../generated/prisma/enums.js";

export const sellerRoles = [Role.FOURNISSEUR, Role.GROSSISTE] as const;

export const buyerRoles = [
  Role.DISTRIBUTEUR,
  Role.RESTAURANT,
  Role.RESTAURANT_UNIVERSITAIRE,
  Role.SUPERMARCHE,
  Role.RESIDENCE_UNIVERSITAIRE,
] as const;

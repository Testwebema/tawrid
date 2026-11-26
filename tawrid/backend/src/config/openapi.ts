export const openApiDocument = {
  openapi: "3.0.3",
  info: {
    title: "TAWRID API",
    version: "1.0.0",
    description: "API REST de la plateforme TAWRID.",
  },
  servers: [{ url: "/api/v1" }],
  paths: {
    "/health": {
      get: {
        summary: "Vérifier que l'API répond",
        responses: {
          "200": { description: "API opérationnelle" },
        },
      },
    },
    "/ready": {
      get: {
        summary: "Vérifier la disponibilité de la base de données",
        responses: {
          "200": { description: "API et base de données disponibles" },
          "503": { description: "Base de données indisponible" },
        },
      },
    },
  },
} as const;

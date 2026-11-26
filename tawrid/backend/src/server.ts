import "dotenv/config";
import { app, port } from "./app.js";
import { prisma } from "./config/prisma.js";

const server = app.listen(port, () => {
  console.info(`TAWRID API disponible sur le port ${port}.`);
});

function shutdown(signal: string): void {
  console.info(`Arrêt de l'API (${signal}).`);
  server.close(() => {
    void prisma.$disconnect().then(() => process.exit(0));
  });
}

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));

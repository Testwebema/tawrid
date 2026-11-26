# TAWRID Backend

Backend REST séparé du frontend Vite, développé avec Express, TypeScript,
PostgreSQL et Prisma.

## Pré-requis

- Node.js 20.19+ (ou 22.12+)
- PostgreSQL accessible

## Configuration locale

1. Copier `.env.example` vers `.env`.
2. Renseigner `DATABASE_URL` et générer deux secrets distincts d'au moins
   32 caractères pour `JWT_ACCESS_SECRET` et `JWT_REFRESH_SECRET`.
3. Installer les dépendances avec `npm install`.
4. Générer Prisma : `npm run db:generate`.
5. Valider le schéma : `npm run db:validate`.
6. Lancer les tests : `npm test`.
7. Démarrer l'API : `npm run dev`.

L'API répond sur `http://localhost:4000`. `GET /api/v1/health` vérifie le
processus; `GET /api/v1/ready` vérifie également PostgreSQL.
La documentation OpenAPI sera disponible sur `/api/docs`.

## Choix métier confirmés

- Les fournisseurs et les grossistes peuvent vendre; les autres espaces
  professionnels achètent.
- Les huit rôles (sept espaces professionnels et administrateur) sont
  prévus dans le schéma.
- Les fournisseurs et grossistes devront être validés par un administrateur
  avant de pouvoir vendre.
- Les commandes suivent les statuts du PRD : attente, confirmée,
  préparation, expédiée, livrée et annulée.
- La devise de référence est le DZD. L'unité est choisie par produit parmi
  les unités validées dans le PRD.

Les politiques de stock, le modèle de rattachement des utilisateurs aux
entreprises, les règles d'inscription, le processus de livraison et le
prestataire de paiement restent à confirmer. Aucun flux dépendant de ces
décisions n'est inclus dans cette phase.

Ne pas committer `.env` ni de secrets. Aucune passerelle de paiement n'est
configurée dans cette phase.

## État de développement

L'infrastructure Express, les sondes de santé, la documentation OpenAPI, la
configuration Prisma et les fondations JWT/autorisation par rôle sont en
place. Les jetons d'accès expirent après 15 minutes. Les routes de connexion,
d'inscription, de déconnexion et de renouvellement ne sont pas encore
implémentées : elles dépendent du modèle utilisateur/entreprise et des règles
d'inscription à valider.

La connexion à une instance PostgreSQL réelle et les migrations n'ont pas été
exécutées. La sonde `GET /api/v1/ready` répond `503` tant que PostgreSQL n'est
pas accessible.

Vérifications exécutées :

- `npm test` — 7 tests réussis.
- `npm run build` — réussi.
- `npm run db:generate` et `npm run db:validate` — réussis.
- `npm audit` — aucune vulnérabilité signalée.

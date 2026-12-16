# 3ADev Innovation — Next.js + Supabase PostgreSQL

Site institutionnel 3ADev Innovation construit avec Next.js 15, React 19 et TypeScript. Le projet comprend les pages publiques, un espace administrateur protégé, les formulaires de contact et de candidature, ainsi qu'un bouton WhatsApp flottant (+229 01 40 06 86 05).

## Connexion Supabase ciblée

- Compte : Aryus
- Projet : `3ADEV-INNOVATION`
- Project ref : `xmmtmjcosrkefibtugyw`
- Région : `eu-west-1` (Irlande)
- Projet Supabase : actif.

Le schéma SQL de ce projet a été installé et vérifié sur ce projet Supabase. Les huit tables attendues sont : `admins`, `testimonials`, `projects`, `news`, `careers`, `messages`, `applications`, `site_settings`.

## 1. Comment le site communique avec Supabase

Cette version utilise le pilote PostgreSQL `pg` dans `lib/db.ts`, exclusivement côté serveur Next.js. Elle n'utilise pas `supabase-js` côté navigateur. Les pages et API Next.js lisent/écrivent dans PostgreSQL avec `DATABASE_URL`.

Les tables ont RLS activé et aucun privilège n'est accordé aux rôles API `anon` et `authenticated`. Les visiteurs passent par les routes publiques Next.js (contact et candidatures) ; les modifications du contenu et l'administration passent par les routes serveur protégées par la session administrateur. Ne jamais exposer la chaîne PostgreSQL, le mot de passe de base ou une clé secrète dans le navigateur ou dans une variable `NEXT_PUBLIC_*`.

## 2. Récupérer la chaîne de connexion

Dans le dashboard du projet `3ADEV-INNOVATION` :
1. Cliquer sur **Connect**.
2. Choisir **Transaction pooler** / **Transaction mode**.
3. Copier la chaîne URI PostgreSQL fournie par Supabase.
4. La placer dans `DATABASE_URL` dans `.env.local` (local) et dans les variables d'environnement Vercel (production).

Utiliser la chaîne exacte du dashboard : l'hôte du pooler dépend de la configuration du projet. Ne pas inventer l'hôte. Si le mot de passe contient des caractères spéciaux (`@`, `#`, `%`, `/`, etc.), il doit être encodé pour une URL. Ne pas envoyer le mot de passe dans le chat et ne pas le committer dans Git.

## 3. Installation locale (Windows PowerShell)

Prérequis : Node.js 20.9 ou supérieur.

```powershell
npm install
Copy-Item .env.example .env.local
```

Ouvrir `.env.local` et renseigner :
- `DATABASE_URL` : chaîne PostgreSQL copiée depuis Connect > Transaction pooler.
- `AUTH_SECRET` : secret aléatoire long, différent en local et en production.
- `NEXT_PUBLIC_SITE_URL=http://localhost:3000`

Pour générer `AUTH_SECRET` :
```bash
node -e "console.log(require('crypto').randomBytes(48).toString('base64url'))"
```

## 4. Créer le compte administrateur

Il n'existe pas d'inscription administrateur publique. Après avoir configuré `.env.local`, exécuter :

```bash
npm run admin:create -- "Aryus" "ton-email@exemple.com" "UnMotDePasseTresSolide2026!"
```

Le mot de passe doit contenir au moins 12 caractères. Cette commande crée le compte ou met à jour le mot de passe de l'adresse indiquée. Choisir un mot de passe unique et ne pas le partager.

## 5. Démarrer et se connecter

```bash
npm run dev
```

- Connexion admin : `http://localhost:3000/admin/login`
- Tableau de bord : `http://localhost:3000/admin`

Saisir exactement l'adresse e-mail et le mot de passe passés à `npm run admin:create`.

## 6. Déploiement Vercel

Dans Vercel > Project Settings > Environment Variables, ajouter :
- `DATABASE_URL` : URI Transaction Pooler du projet Supabase.
- `AUTH_SECRET` : secret aléatoire fort.
- `NEXT_PUBLIC_SITE_URL` : URL HTTPS du site.

Appliquer les variables à Production (et Preview si nécessaire), puis redéployer. Créer l'administrateur de production depuis un terminal sécurisé configuré avec la même `DATABASE_URL` de production :

```bash
npm run admin:create -- "Aryus" "ton-email@exemple.com" "UnMotDePasseTresSolide2026!"
```

Puis ouvrir `https://ton-domaine.com/admin/login`.

## 7. Contenu et limites actuelles

- Gestion des témoignages, réalisations, actualités et offres de carrière.
- Réception des messages et candidatures.
- Images saisies sous forme d'URL ; les CV sont enregistrés comme URL. Aucun upload de fichier n'est inclus dans cette version.
- Aucun anti-spam / rate-limit n'est encore installé sur les formulaires publics : à ajouter avant une campagne publique.
- Remplacer les contenus d'exemple par des références, chiffres et témoignages réels et validés.

## 8. Sécurité

- Le fichier `.env.local` doit rester hors de Git (il est ignoré par `.gitignore`).
- Ne jamais communiquer le mot de passe PostgreSQL.
- Un mot de passe PostgreSQL partagé dans une conversation doit être réinitialisé dans Supabase, puis la variable `DATABASE_URL` mise à jour localement et sur Vercel.
- Limiter les comptes administrateurs et conserver des sauvegardes de la base.

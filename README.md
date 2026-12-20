# Mon dashboard

Dashboard lifestyle personnel : aujourd'hui, calendrier, courses, cheveux & peau, notes, argent et suivi de cycle.
Site statique (HTML, CSS, JS sans build) qui stocke tout dans Supabase.

## Sécurité

- **Aucune donnée dans ce dépôt.** Tout est dans la table `dash_items` de Supabase.
- **Connexion** par e-mail + mot de passe, puis **double authentification obligatoire** (appli TOTP).
- **RLS** : chaque compte ne lit et n'écrit que ses lignes, et seulement avec une session `aal2` (voir `supabase/migrations`).
  Le rôle `anon` n'a aucun droit sur la table.
- La clé dans `config.js` est la clé *publishable* : elle est publique par conception, la protection vient des règles RLS.
- **Content-Security-Policy** stricte : le navigateur ne peut parler qu'à Supabase, aucun script externe
  (supabase-js 2.120.0 et DOMPurify 3.5.0 sont copiés dans `vendor/`).
- Verrouillage automatique après 30 minutes sans activité.

### À régler une fois dans le tableau de bord Supabase

1. Authentication → Sign In / Providers → désactiver **Allow new users to sign up**.
2. Authentication → Attack Protection → activer **Prevent use of leaked passwords**, longueur minimale 12.
3. Authentication → URL Configuration → ajouter l'adresse du site dans **Redirect URLs** (pour « mot de passe oublié »).
4. Authentication → Multi-Factor → TOTP activé (par défaut).

## Mise en ligne (Vercel)

Le site est hébergé sur Vercel depuis ce dépôt privé : chaque push sur `main` redéploie automatiquement.
`vercel.json` ajoute les en-têtes de sécurité (CSP, interdiction d'affichage dans une iframe, HSTS…).
Pense à mettre l'adresse Vercel dans les Redirect URLs de Supabase.

## Fichiers

- `index.html`, `styles.css`, `app.js` : l'app
- `config.js` : URL du projet Supabase et clé publishable
- `vendor/` : bibliothèques figées
- `supabase/migrations/` : schéma et règles d'accès

## Sauvegarde

Bouton « Mon compte » → *Télécharger une sauvegarde*. Le fichier contient des données de santé : ne le mets jamais dans ce dépôt.

# Gestion des Utilisateurs - TP React + Express.js

Application CRUD simple pour ajouter, afficher, modifier et supprimer des utilisateurs via une API REST Express et une interface React.

Chaque utilisateur contient maintenant plusieurs informations:

- Nom complet
- Email
- Telephone
- Role
- Departement
- Poste
- Statut

## Structure du projet

```text
gestion-utilisateurs/
|-- backend/
|   |-- server.js        API REST Express.js (port 5000)
|   |-- package.json
|   `-- package-lock.json
|-- frontend/
|   |-- src/
|   |   |-- App.jsx      Composant React principal
|   |   |-- main.jsx     Point d'entree React
|   |   `-- index.css    Styles
|   |-- index.html
|   |-- package-lock.json
|   |-- vite.config.js
|   `-- package.json
`-- docs/
    |-- rapport-projet.md
    `-- screenshots/
```

## Installation et lancement

### 1. Backend

```bash
cd backend
npm install
npm start
```

Le serveur demarre sur `http://localhost:5000`.
Sous PowerShell, vous pouvez changer le port avec `$env:PORT=5001; npm start`.

### 2. Frontend

```bash
cd frontend
npm install
npm run dev
```

L'interface s'ouvre sur `http://localhost:5173`.
Si le backend n'utilise pas le port 5000, lancez le frontend avec `$env:VITE_API_URL="http://localhost:5001"; npm run dev`.

## Routes API disponibles

| Methode | Route                 | Description |
|---------|-----------------------|-------------|
| GET     | `/utilisateurs`       | Recuperer tous les utilisateurs |
| GET     | `/utilisateurs/:id`   | Recuperer un utilisateur par ID |
| POST    | `/utilisateurs`       | Ajouter un utilisateur |
| PUT     | `/utilisateurs/:id`   | Modifier un utilisateur |
| DELETE  | `/utilisateurs/:id`   | Supprimer un utilisateur |

Exemple de corps JSON pour `POST` et `PUT`:

```json
{
  "nom": "Sara Amrani",
  "email": "sara@example.com",
  "telephone": "0612345678",
  "role": "Utilisateur",
  "departement": "Informatique",
  "poste": "Developpeuse frontend",
  "statut": "Actif"
}
```

## Tester l'API sans le frontend

```bash
curl http://localhost:5000/utilisateurs

curl -X POST http://localhost:5000/utilisateurs \
  -H "Content-Type: application/json" \
  -d '{"nom":"Youssef Alaoui","email":"youssef@example.com","telephone":"0677112233","role":"Editeur","departement":"Support","poste":"Technicien support","statut":"Actif"}'

curl -X PUT http://localhost:5000/utilisateurs/1 \
  -H "Content-Type: application/json" \
  -d '{"nom":"Ahmed Benali","email":"ahmed.benali@example.com","telephone":"0612345678","role":"Admin","departement":"Informatique","poste":"Responsable systeme","statut":"Actif"}'

curl -X DELETE http://localhost:5000/utilisateurs/2
```

## Rapport du projet

Le rapport est disponible en deux formats:

- Markdown: `docs/rapport-projet.md`
- LaTeX: `docs/rapport-projet.tex`
- PDF compile depuis LaTeX: `docs/rapport-projet.pdf`

Les captures utilisees dans le rapport se trouvent dans `docs/screenshots/`.

## Notes

- Les donnees sont stockees en memoire dans `backend/server.js`.
- Elles sont reinitialisees a chaque redemarrage du backend.
- L'API valide les champs obligatoires, le format email, le telephone et les emails dupliques.

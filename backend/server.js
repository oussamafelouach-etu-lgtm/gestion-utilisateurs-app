const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let utilisateurs = [
  {
    id: 1,
    nom: "Ahmed Benali",
    email: "ahmed@example.com",
    telephone: "0612345678",
    role: "Admin",
    departement: "Informatique",
    poste: "Responsable systeme",
    statut: "Actif",
  },
  {
    id: 2,
    nom: "Fatima Zahra",
    email: "fatima@example.com",
    telephone: "0698765432",
    role: "Utilisateur",
    departement: "Commercial",
    poste: "Chargee client",
    statut: "Actif",
  },
];

let nextId = 3;

function trouverUtilisateur(id) {
  return utilisateurs.find((utilisateur) => utilisateur.id === id);
}

function nettoyerTexte(valeur) {
  return typeof valeur === "string" ? valeur.trim() : "";
}

function lireDonneesUtilisateur(body) {
  return {
    nom: nettoyerTexte(body.nom),
    email: nettoyerTexte(body.email).toLowerCase(),
    telephone: nettoyerTexte(body.telephone),
    role: nettoyerTexte(body.role),
    departement: nettoyerTexte(body.departement),
    poste: nettoyerTexte(body.poste),
    statut: nettoyerTexte(body.statut),
  };
}

function validerUtilisateur({
  nom,
  email,
  telephone,
  role,
  departement,
  poste,
  statut,
}) {
  if (!nom || !email || !telephone || !role || !departement || !poste || !statut) {
    return "Tous les champs sont obligatoires.";
  }

  const emailValide = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  if (!emailValide) {
    return "L'adresse email n'est pas valide.";
  }

  const telephoneValide = /^[0-9+\s().-]{6,20}$/.test(telephone);
  if (!telephoneValide) {
    return "Le numero de telephone n'est pas valide.";
  }

  return null;
}

app.get("/utilisateurs", (req, res) => {
  res.json(utilisateurs);
});

app.get("/utilisateurs/:id", (req, res) => {
  const id = Number(req.params.id);
  const utilisateur = trouverUtilisateur(id);

  if (!utilisateur) {
    return res.status(404).json({ erreur: "Utilisateur introuvable." });
  }

  res.json(utilisateur);
});

app.post("/utilisateurs", (req, res) => {
  const donnees = lireDonneesUtilisateur(req.body);

  const erreur = validerUtilisateur(donnees);
  if (erreur) {
    return res.status(400).json({ erreur });
  }

  const emailExiste = utilisateurs.some(
    (utilisateur) => utilisateur.email.toLowerCase() === donnees.email
  );
  if (emailExiste) {
    return res.status(409).json({ erreur: "Cet email existe deja." });
  }

  const nouvelUtilisateur = {
    id: nextId++,
    ...donnees,
  };

  utilisateurs.push(nouvelUtilisateur);

  res.status(201).json(nouvelUtilisateur);
});

app.put("/utilisateurs/:id", (req, res) => {
  const id = Number(req.params.id);
  const utilisateur = trouverUtilisateur(id);

  if (!utilisateur) {
    return res.status(404).json({ erreur: "Utilisateur introuvable." });
  }

  const donnees = lireDonneesUtilisateur(req.body);

  const erreur = validerUtilisateur(donnees);
  if (erreur) {
    return res.status(400).json({ erreur });
  }

  const emailExiste = utilisateurs.some(
    (item) => item.id !== id && item.email.toLowerCase() === donnees.email
  );
  if (emailExiste) {
    return res.status(409).json({ erreur: "Cet email existe deja." });
  }

  Object.assign(utilisateur, donnees);

  res.json(utilisateur);
});

app.delete("/utilisateurs/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = utilisateurs.findIndex((utilisateur) => utilisateur.id === id);

  if (index === -1) {
    return res.status(404).json({ erreur: "Utilisateur introuvable." });
  }

  utilisateurs.splice(index, 1);

  res.json({ message: "Utilisateur supprime avec succes." });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Serveur demarre sur http://localhost:${PORT}`);
  console.log(`GET    http://localhost:${PORT}/utilisateurs`);
  console.log(`GET    http://localhost:${PORT}/utilisateurs/:id`);
  console.log(`POST   http://localhost:${PORT}/utilisateurs`);
  console.log(`PUT    http://localhost:${PORT}/utilisateurs/:id`);
  console.log(`DELETE http://localhost:${PORT}/utilisateurs/:id`);
});

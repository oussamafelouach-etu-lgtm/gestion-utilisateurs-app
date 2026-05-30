import { useEffect, useState } from "react";
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";
const ROLES = ["Admin", "Editeur", "Utilisateur"];
const DEPARTEMENTS = [
  "Informatique",
  "Ressources humaines",
  "Commercial",
  "Finance",
  "Support",
];
const STATUTS = ["Actif", "Inactif", "Suspendu"];

const formulaireInitial = {
  nom: "",
  email: "",
  telephone: "",
  role: "Utilisateur",
  departement: "Informatique",
  poste: "",
  statut: "Actif",
};

function initiales(nom) {
  return nom
    .split(" ")
    .filter(Boolean)
    .map((mot) => mot[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

function messageErreur(err, fallback) {
  return err.response?.data?.erreur || fallback;
}

function App() {
  const [utilisateurs, setUtilisateurs] = useState([]);
  const [formulaire, setFormulaire] = useState(formulaireInitial);
  const [editionId, setEditionId] = useState(null);
  const [chargement, setChargement] = useState(false);
  const [envoi, setEnvoi] = useState(false);
  const [erreur, setErreur] = useState("");
  const [suppressionEnCours, setSuppressionEnCours] = useState(null);

  const chargerUtilisateurs = async () => {
    setChargement(true);
    setErreur("");

    try {
      const res = await axios.get(`${API_URL}/utilisateurs`);
      setUtilisateurs(res.data);
    } catch (err) {
      setErreur(
        "Impossible de joindre le serveur. Verifiez que le backend tourne sur le port 5000."
      );
    } finally {
      setChargement(false);
    }
  };

  useEffect(() => {
    chargerUtilisateurs();
  }, []);

  const mettreAJourChamp = (champ, valeur) => {
    setFormulaire((courant) => ({
      ...courant,
      [champ]: valeur,
    }));
  };

  const reinitialiserFormulaire = () => {
    setFormulaire(formulaireInitial);
    setEditionId(null);
    setErreur("");
  };

  const enregistrerUtilisateur = async (e) => {
    e.preventDefault();

    const donnees = {
      nom: formulaire.nom.trim(),
      email: formulaire.email.trim(),
      telephone: formulaire.telephone.trim(),
      role: formulaire.role,
      departement: formulaire.departement,
      poste: formulaire.poste.trim(),
      statut: formulaire.statut,
    };

    if (
      !donnees.nom ||
      !donnees.email ||
      !donnees.telephone ||
      !donnees.role ||
      !donnees.departement ||
      !donnees.poste ||
      !donnees.statut
    ) {
      setErreur("Veuillez remplir tous les champs.");
      return;
    }

    setEnvoi(true);
    setErreur("");

    try {
      if (editionId) {
        await axios.put(`${API_URL}/utilisateurs/${editionId}`, donnees);
      } else {
        await axios.post(`${API_URL}/utilisateurs`, donnees);
      }

      reinitialiserFormulaire();
      await chargerUtilisateurs();
    } catch (err) {
      setErreur(
        messageErreur(
          err,
          editionId
            ? "Erreur lors de la modification de l'utilisateur."
            : "Erreur lors de l'ajout de l'utilisateur."
        )
      );
    } finally {
      setEnvoi(false);
    }
  };

  const modifierUtilisateur = (utilisateur) => {
    setEditionId(utilisateur.id);
    setFormulaire({
      nom: utilisateur.nom,
      email: utilisateur.email,
      telephone: utilisateur.telephone || "",
      role: utilisateur.role || "Utilisateur",
      departement: utilisateur.departement || "Informatique",
      poste: utilisateur.poste || "",
      statut: utilisateur.statut || "Actif",
    });
    setErreur("");
  };

  const supprimerUtilisateur = async (id) => {
    setSuppressionEnCours(id);
    setErreur("");

    try {
      await axios.delete(`${API_URL}/utilisateurs/${id}`);

      if (editionId === id) {
        reinitialiserFormulaire();
      }

      await chargerUtilisateurs();
    } catch (err) {
      setErreur(
        messageErreur(err, "Erreur lors de la suppression de l'utilisateur.")
      );
    } finally {
      setSuppressionEnCours(null);
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <div>
          <p className="eyebrow">CRUD React + Express</p>
          <h1>
            Gestion des Utilisateurs
            <span className="badge">{utilisateurs.length}</span>
          </h1>
        </div>
      </header>

      {erreur && <div className="state-error">{erreur}</div>}

      <section className="card">
        <p className="card-title">
          {editionId ? "Modifier un utilisateur" : "Ajouter un utilisateur"}
        </p>

        <form className="form" onSubmit={enregistrerUtilisateur}>
          <div className="input-grid">
            <label>
              <span>Nom complet</span>
              <input
                type="text"
                placeholder="Ex: Sara Amrani"
                value={formulaire.nom}
                onChange={(e) => mettreAJourChamp("nom", e.target.value)}
              />
            </label>

            <label>
              <span>Email</span>
              <input
                type="email"
                placeholder="sara@example.com"
                value={formulaire.email}
                onChange={(e) => mettreAJourChamp("email", e.target.value)}
              />
            </label>

            <label>
              <span>Telephone</span>
              <input
                type="tel"
                placeholder="0612345678"
                value={formulaire.telephone}
                onChange={(e) =>
                  mettreAJourChamp("telephone", e.target.value)
                }
              />
            </label>

            <label>
              <span>Role</span>
              <select
                value={formulaire.role}
                onChange={(e) => mettreAJourChamp("role", e.target.value)}
              >
                {ROLES.map((role) => (
                  <option key={role} value={role}>
                    {role}
                  </option>
                ))}
              </select>
            </label>

            <label>
              <span>Departement</span>
              <select
                value={formulaire.departement}
                onChange={(e) =>
                  mettreAJourChamp("departement", e.target.value)
                }
              >
                {DEPARTEMENTS.map((departement) => (
                  <option key={departement} value={departement}>
                    {departement}
                  </option>
                ))}
              </select>
            </label>

            <label>
              <span>Poste</span>
              <input
                type="text"
                placeholder="Ex: Responsable RH"
                value={formulaire.poste}
                onChange={(e) => mettreAJourChamp("poste", e.target.value)}
              />
            </label>

            <label>
              <span>Statut</span>
              <select
                value={formulaire.statut}
                onChange={(e) => mettreAJourChamp("statut", e.target.value)}
              >
                {STATUTS.map((statut) => (
                  <option key={statut} value={statut}>
                    {statut}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="form-actions">
            {editionId && (
              <button
                type="button"
                className="btn btn-secondary"
                onClick={reinitialiserFormulaire}
                disabled={envoi}
              >
                Annuler
              </button>
            )}

            <button className="btn btn-primary" type="submit" disabled={envoi}>
              {envoi
                ? "Enregistrement..."
                : editionId
                ? "Enregistrer"
                : "Ajouter"}
            </button>
          </div>
        </form>
      </section>

      <section className="card">
        <p className="card-title">
          {chargement
            ? "Chargement..."
            : `Liste des utilisateurs (${utilisateurs.length})`}
        </p>

        {!chargement && utilisateurs.length === 0 && (
          <p className="state-empty">
            Aucun utilisateur enregistre pour l'instant.
          </p>
        )}

        <ul className="users-list">
          {utilisateurs.map((utilisateur) => (
            <li key={utilisateur.id} className="user-item">
              <div className="user-avatar">{initiales(utilisateur.nom)}</div>

              <div className="user-info">
                <div className="user-name">{utilisateur.nom}</div>
                <div className="user-email">{utilisateur.email}</div>
                <div className="user-meta">
                  <span>{utilisateur.telephone || "Telephone non defini"}</span>
                  <span>{utilisateur.departement || "Departement non defini"}</span>
                  <span>{utilisateur.poste || "Poste non defini"}</span>
                </div>
              </div>

              <div className="user-badges">
                <span className="role-pill">{utilisateur.role}</span>
                <span
                  className={`status-pill status-${(
                    utilisateur.statut || "Actif"
                  ).toLowerCase()}`}
                >
                  {utilisateur.statut || "Actif"}
                </span>
              </div>

              <div className="user-actions">
                <button
                  className="btn btn-secondary"
                  type="button"
                  onClick={() => modifierUtilisateur(utilisateur)}
                >
                  Modifier
                </button>

                <button
                  className="btn btn-danger"
                  type="button"
                  onClick={() => supprimerUtilisateur(utilisateur.id)}
                  disabled={suppressionEnCours === utilisateur.id}
                >
                  {suppressionEnCours === utilisateur.id
                    ? "..."
                    : "Supprimer"}
                </button>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

export default App;

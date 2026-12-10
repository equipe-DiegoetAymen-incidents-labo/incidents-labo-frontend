import { useCallback, useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { api } from '../api/client';
import Chargement, { MessageErreur } from '../components/EtatsAffichage';
import HistoriqueStatuts from '../components/HistoriqueStatuts';

const STATUTS = ["OUVERT", "ASSIGNE", "EN_COURS", "RESOLU", "FERME"];

export default function DetailIncident() {
  const { id } = useParams();
  const [incident, setIncident] = useState(null);
  const [poste, setPoste] = useState(null);
  const [erreur, setErreur] = useState(null);
  const [commentaires, setCommentaires] = useState([]);
  const [auteur, setAuteur] = useState("");
  const [texte, setTexte] = useState("");

  const charger = useCallback(() => {
    api
      .trouverIncident(id)
      .then((incidentCharge) => {
        setIncident(incidentCharge);
        return api.trouverPoste(incidentCharge.posteId);
      })
      .then(setPoste)
      .catch((e) => setErreur(e.message));
  }, [id]);

  useEffect(() => {
    charger();
  }, [charger]);

  useEffect(() => {
    api
      .listerCommentaires(id)
      .then(setCommentaires)
      .catch((e) => setErreur(e.message));
  }, [id]);

  async function changerStatut(nouveauStatut) {
    try {
      const miseAJour = await api.changerStatutIncident(id, nouveauStatut);
      setIncident(miseAJour);
    } catch (e) {
      setErreur(e.message);
    }
  }

  async function ajouterCommentaire(e) {
    e.preventDefault();

    try {
      await api.ajouterCommentaire(id, auteur, texte);
      const liste = await api.listerCommentaires(id);
      setCommentaires(liste);
      setAuteur("");
      setTexte("");
    } catch (e) {
      setErreur(e.message);
    }
  }

  if (erreur) return <MessageErreur message={erreur} />;
  if (!incident) return <Chargement />;

  return (
    <section>
      <Link to="/incidents" className="lien-retour">
        ← Retour aux incidents
      </Link>
      <h1>Incident #{incident.id}</h1>
      <p className="description-incident">{incident.description}</p>

      <dl className="fiche-details">
        <dt>Priorité</dt>
        <dd>{incident.priorite}</dd>
        <dt>Statut</dt>
        <dd>{incident.statut}</dd>
        <dt>Poste</dt>
        <dd>{poste ? `Poste ${poste.numero} (${poste.etat})` : "—"}</dd>
        <dt>Signalé le</dt>
        <dd>{new Date(incident.dateSignalement).toLocaleString("fr-CA")}</dd>
        <dt>Technicien assigné</dt>
        <dd>{incident.technicienAssigne || "Aucun"}</dd>
      </dl>

      <div className="actions-statut">
        <p>Changer le statut :</p>
        {STATUTS.map((statut) => (
          <button
            key={statut}
            className="bouton"
            disabled={statut === incident.statut}
            onClick={() => changerStatut(statut)}
          >
            {statut}
          </button>
        ))}
      </div>

      <h2>Commentaires de suivi</h2>

      {commentaires.length === 0 && <p>Aucun commentaire.</p>}

      <div className="liste-cartes">
        {commentaires.map((commentaire) => (
          <div key={commentaire.id} className="carte">
            <strong>{commentaire.auteur}</strong>
            <p>{commentaire.texte}</p>
            <small>{new Date(commentaire.date).toLocaleString("fr-CA")}</small>
          </div>
        ))}
      </div>

      <form className="formulaire" onSubmit={ajouterCommentaire}>
        <label>
          Auteur
          <input
            type="text"
            value={auteur}
            onChange={(e) => setAuteur(e.target.value)}
            required
          />
        </label>

        <label>
          Commentaire
          <textarea
            value={texte}
            onChange={(e) => setTexte(e.target.value)}
            required
            rows={4}
          />
        </label>

        <button type="submit" className="bouton bouton--principal">
          Ajouter le commentaire
        </button>
      </form>
      <HistoriqueStatuts incidentId={incident.id} statut={incident.statut} />
      
    </section>
  );
}

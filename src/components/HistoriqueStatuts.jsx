import { useEffect, useState } from 'react';
import { api } from '../api/client';
import Chargement, { MessageErreur } from './EtatsAffichage';

export default function HistoriqueStatuts({ incidentId, statut }) {
  const [changements, setChangements] = useState(null);
  const [erreur, setErreur] = useState(null);

  // On recharge l'historique quand l'incident change ou quand son statut change.
  useEffect(() => {
    api
      .listerHistorique(incidentId)
      .then(setChangements)
      .catch((e) => setErreur(e.message));
  }, [incidentId, statut]);

  return (
    <section className="historique-statuts">
      <h2>Historique des statuts</h2>
      {erreur && <MessageErreur message={erreur} />}
      {!erreur && !changements && <Chargement />}
      {changements && changements.length === 0 && (
        <p className="etat-info">Aucun changement de statut pour le moment.</p>
      )}
      {changements && changements.length > 0 && (
        <ul>
          {changements.map((changement) => (
            <li key={changement.id}>
              {new Date(changement.date).toLocaleString('fr-CA')} — {changement.ancienStatut} →{' '}
              {changement.nouveauStatut}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
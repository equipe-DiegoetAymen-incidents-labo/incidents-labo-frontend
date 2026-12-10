import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api/client';
import Chargement, { MessageErreur } from '../components/EtatsAffichage';

export default function ListeLocaux() {
  const [locaux, setLocaux] = useState(null);
  const [erreur, setErreur] = useState(null);

  useEffect(() => {
    api
      .listerLocaux()
      .then(setLocaux)
      .catch((e) => setErreur(e.message));
  }, []);

  if (erreur) return <MessageErreur message={erreur} />;
  if (!locaux) return <Chargement />;

  return (
  <section>
    <h1>Locaux informatiques</h1>
    <p className="sous-titre">
      Consultez les locaux et leurs postes informatiques.
    </p>

    {locaux.length === 0 && (
      <p className="etat-vide">Aucun local disponible.</p>
    )}

    <ul className="liste-cartes">
      {locaux.map((local) => (
        <li key={local.id} className="carte carte-local">
          <Link to={`/locaux/${local.id}/postes`}>
            <h2>{local.nom}</h2>
            <p>Bâtiment : {local.batiment}</p>
            <span className="carte-lien">Consulter les postes</span>
          </Link>
        </li>
      ))}
    </ul>
  </section>
);
}

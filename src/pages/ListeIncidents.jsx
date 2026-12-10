import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api/client';
import Chargement, { MessageErreur } from '../components/EtatsAffichage';

export default function ListeIncidents() {
  const [incidents, setIncidents] = useState(null);
  const [erreur, setErreur] = useState(null);
  const [filtreStatut, setFiltreStatut] = useState('TOUS');
  const [filtrePriorite, setFiltrePriorite] = useState('TOUTES');
  const [filtreDu, setFiltreDu] = useState('');
  const [filtreAu, setFiltreAu] = useState('');
  const [locaux, setLocaux] = useState([]);
  const [filtreLocal, setFiltreLocal] = useState('');

  useEffect(() => {
    api
      .listerLocaux()
      .then(setLocaux)
      .catch((e) => setErreur(e.message));
  }, []);

  useEffect(() => {
    const priorite = filtrePriorite === 'TOUTES' ? null : filtrePriorite;
    const statut = filtreStatut === 'TOUS' ? null : filtreStatut;

    api
      .listerIncidents(filtreLocal, priorite, statut, filtreDu, filtreAu)
      .then(setIncidents)
      .catch((e) => setErreur(e.message));
  }, [filtreLocal, filtrePriorite, filtreStatut, filtreDu, filtreAu]);

  async function exporterCsv() {
    const priorite = filtrePriorite === 'TOUTES' ? null : filtrePriorite;
    const statut = filtreStatut === 'TOUS' ? null : filtreStatut;

    try {
      const fichier = await api.exporterCsv(filtreLocal, priorite, statut, filtreDu, filtreAu);

      const url = URL.createObjectURL(fichier);
      const lien = document.createElement('a');

      lien.href = url;
      lien.download = 'incidents.csv';
      lien.click();

    } catch (e) {
      setErreur(e.message);
    }
  }

  if (erreur) return <MessageErreur message={erreur} />;
  if (!incidents) return <Chargement />;

  return (
    <section>
      <div className="entete-page">
        <h1>Incidents</h1>

        <button className="bouton" onClick={exporterCsv}>
          Exporter en CSV
        </button>

        <Link className="bouton bouton--principal" to="/incidents/nouveau">
          + Signaler un incident
        </Link>
      </div>

      <div className="barre-filtres">
        <label>
          Local
          <select value={filtreLocal} onChange={(e) => setFiltreLocal(e.target.value)}>
            <option value="">Tous les locaux</option>
            {locaux.map((local) => (
              <option key={local.id} value={local.id}>
                {local.nom}
              </option>
            ))}
          </select>
        </label>

        <label>
          Statut
          <select value={filtreStatut} onChange={(e) => setFiltreStatut(e.target.value)}>
            <option value="TOUS">Tous</option>
            <option value="OUVERT">Ouvert</option>
            <option value="ASSIGNE">Assigné</option>
            <option value="EN_COURS">En cours</option>
            <option value="RESOLU">Résolu</option>
            <option value="FERME">Fermé</option>
          </select>
        </label>

        <label>
          Priorité
          <select value={filtrePriorite} onChange={(e) => setFiltrePriorite(e.target.value)}>
            <option value="TOUTES">Toutes</option>
            <option value="HAUTE">Haute</option>
            <option value="MOYENNE">Moyenne</option>
            <option value="BASSE">Basse</option>
          </select>
        </label>

        <label>
          Du
          <input
            type="date"
            value={filtreDu}
            onChange={(e) => setFiltreDu(e.target.value)}
          />
        </label>

        <label>
          Au
          <input
            type="date"
            value={filtreAu}
            onChange={(e) => setFiltreAu(e.target.value)}
          />
        </label>
      </div>

      <p className="sous-titre">
        Nombre d'incidents : {incidents.length}
      </p>

      {incidents.length === 0 && (
        <p className="etat-vide">
          Aucun incident ne correspond aux filtres sélectionnés.
        </p>
      )}

      <ul className="liste-incidents">
        {incidents.map((incident) => (
          <li key={incident.id} className="carte carte-incident">
            <Link to={`/incidents/${incident.id}`}>
              <div className="incident-entete">
                <span className="incident-numero">
                  Incident #{incident.id}
                </span>
                <span className="badge">{incident.statut}</span>
              </div>

              <h2>{incident.description}</h2>

              <div className="incident-infos">
                <span className={`badge badge--priorite-${incident.priorite?.toLowerCase()}`}>
                  {incident.priorite}
                </span>

                <span className="incident-lien">
                  Consulter les détails
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
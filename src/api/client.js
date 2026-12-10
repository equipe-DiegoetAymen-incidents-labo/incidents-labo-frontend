const BASE_URL = '/api';

async function traiterReponse(reponse) {
  if (!reponse.ok) {
    let message = `Erreur ${reponse.status}`;
    try {
      const corps = await reponse.json();
      message = corps.erreur || corps.message || message;
    } catch {
      // Le corps n'était pas du JSON, on garde le message par défaut.
    }
    throw new Error(message);
  }
  if (reponse.status === 204) {
    return null;
  }
  return reponse.json();
}

async function appel(chemin, options = {}) {
  const reponse = await fetch(`${BASE_URL}${chemin}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  return traiterReponse(reponse);
}

function construireFiltres(localId, priorite, statut, du, au) {
  const params = [];

  if (localId) {
    params.push(`localId=${localId}`);
  }

  if (priorite) {
    params.push(`priorite=${priorite}`);
  }

  if (statut) {
    params.push(`statut=${statut}`);
  }

  if (du) {
    params.push(`du=${du}`);
  }

  if (au) {
    params.push(`au=${au}`);
  }

  if (params.length === 0) {
    return '';
  }

  return `?${params.join('&')}`;
}

export const api = {
  // Locaux
  listerLocaux: () => appel('/locaux'),
  trouverLocal: (id) => appel(`/locaux/${id}`),

  // Postes
  listerPostes: (localId) => appel(localId ? `/postes?localId=${localId}` : '/postes'),
  trouverPoste: (id) => appel(`/postes/${id}`),

  // Incidents
  listerIncidents: (localId, priorite, statut, du, au) =>
    appel(`/incidents${construireFiltres(localId, priorite, statut, du, au)}`),
  
  exporterCsv: async (localId, priorite, statut, du, au) => {
    const filtres = construireFiltres(localId, priorite, statut, du, au);
    const reponse = await fetch(`${BASE_URL}/incidents/export${filtres}`);

    if (!reponse.ok) {
      throw new Error("Erreur lors de l'export CSV");
    }

    return reponse.blob();
  },
  trouverIncident: (id) => appel(`/incidents/${id}`),
  creerIncident: (donnees) =>
    appel('/incidents', { method: 'POST', body: JSON.stringify(donnees) }),
  changerStatutIncident: (id, statut) =>
    appel(`/incidents/${id}/statut`, { method: 'PATCH', body: JSON.stringify({ statut }) }),
  assignerTechnicien: (id, technicien) =>
    appel(`/incidents/${id}/assigner`, { method: 'PATCH', body: JSON.stringify({ technicien }) }),

  // Commentaires
  listerCommentaires: (id) => appel(`/incidents/${id}/commentaires`),
  ajouterCommentaire: (id, auteur, texte) =>
    appel(`/incidents/${id}/commentaires`, { method: 'POST', body: JSON.stringify({ auteur, texte }) }),
  listerHistorique: (id) => appel(`/incidents/${id}/historique`),
};

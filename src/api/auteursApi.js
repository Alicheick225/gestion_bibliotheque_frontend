import api from './documentsApi'; // Réutiliser l'instance Axios configurée avec les intercepteurs

// --- TYPES DE DONNÉES (pour référence) ---
// interface Auteur {
//   id: number;
//   nom: string;
//   prenom: string;
//   // Ajoutez d'autres champs si votre API les renvoie
// }

/**
 * Récupère la liste de tous les auteurs depuis l'API.
 * @returns {Promise<Auteur[]>} La liste des auteurs.
 */
export const getAuteurs = async () => {
  try {
    // Supposons que l'endpoint pour les auteurs est '/auteurs/' ou '/api/v1/auteurs/'
    // Ajustez l'URL selon la structure de votre backend FastAPI.
    const response = await api.get('/auteurs/'); 
    
    // Le code ci-dessous formate les données pour correspondre au besoin du Select: {id, nom}
    return response.data.map(auteur => ({
      id: auteur.id,
      // Créer un nom complet pour l'affichage dans la liste déroulante
      nom: `${auteur.prenom} ${auteur.nom}`, 
      // Si vous avez besoin de plus de champs, ajoutez-les ici
    }));
  } catch (error) {
    console.error("Erreur lors de la récupération des auteurs:", error);
    // Lance l'erreur pour que TanStack Query (ou le conteneur) puisse la gérer
    throw new Error(error.response?.data?.detail || "Échec de la récupération des auteurs.");
  }
};

// Si vous aviez des opérations CRUD (création/modification/suppression) sur les auteurs,
// elles seraient également exportées ici (ex: createAuteur, updateAuteur).
import api from './documentsApi'; // Réutiliser l'instance Axios configurée

// --- TYPES DE DONNÉES ATTENDUS DE L'API ---
// interface Editeur {
//   id: number;
//   nom: string;
//   // ... autres champs si pertinent
// }

/**
 * Récupère la liste de tous les éditeurs depuis l'API.
 * @returns {Promise<Array<{id: number, nom: string}>>} La liste des éditeurs formatée.
 */
export const getEditeurs = async () => {
  try {
    // ⚠️ ATTENTION: Ajustez l'URL selon l'endpoint de votre API FastAPI (ex: '/api/v1/editeurs/')
    const response = await api.get('/editeurs/'); 
    
    // Formate les données pour le Select : {id, nom}
    return response.data.map(editeur => ({
      id: editeur.id,
      nom: editeur.nom, 
    }));
  } catch (error) {
    console.error("Erreur lors de la récupération des éditeurs:", error);
    // Lance l'erreur pour que TanStack Query puisse la gérer
    throw new Error(error.response?.data?.detail || "Échec de la récupération des éditeurs.");
  }
};
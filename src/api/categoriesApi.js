import api from './documentsApi'; // Réutiliser l'instance Axios configurée avec les intercepteurs

// --- TYPES DE DONNÉES ATTENDUS DE L'API ---
// interface Categorie {
//   id: number;
//   nom: string;
//   // ... autres champs si pertinent
// }

/**
 * Récupère la liste de toutes les catégories de documents depuis l'API.
 * @returns {Promise<Array<{id: number, nom: string}>>} La liste des catégories formatée.
 */
export const getCategories = async () => {
  try {
    // ⚠️ ATTENTION: Ajustez l'URL selon l'endpoint de votre API FastAPI (ex: '/api/v1/categories/')
    const response = await api.get('/categories/'); 
    
    // Formate les données pour le Select : {id, nom}
    return response.data.map(categorie => ({
      id: categorie.id,
      nom: categorie.nom, 
    }));
  } catch (error) {
    console.error("Erreur lors de la récupération des catégories:", error);
    // Lance l'erreur pour que TanStack Query puisse la gérer
    throw new Error(error.response?.data?.detail || "Échec de la récupération des catégories.");
  }
};
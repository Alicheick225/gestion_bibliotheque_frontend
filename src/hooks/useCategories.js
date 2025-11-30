import { useQuery } from '@tanstack/react-query';
// ⚠️ ASSUREZ-VOUS D'AVOIR CRÉÉ CE FICHIER API !
import { getCategories } from '../api/categoriesApi'; 

// Clé unique pour identifier le cache des catégories
const CATEGORIES_QUERY_KEY = 'categories';

/**
 * Hook personnalisé pour récupérer et mettre en cache la liste des catégories de documents.
 * * Ce hook est utilisé pour peupler la liste déroulante "Catégorie" dans DocumentForm.
 * * @returns {object} Un objet contenant les données (data), l'état de chargement (isLoading), et l'erreur (error).
 */
export const useCategories = () => {
  return useQuery({
    queryKey: [CATEGORIES_QUERY_KEY], // La clé de cache
    queryFn: getCategories,           // La fonction d'appel API
    
    // Options de mise en cache (optionnel : garde les données fraîches pendant 5 minutes)
    staleTime: 1000 * 60 * 5, 
  });
};
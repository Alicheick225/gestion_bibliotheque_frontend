import { useQuery } from '@tanstack/react-query';
import { getEditeurs } from '../api/editeursApi'; // ⬅️ Le lien est établi ici !

// Clé unique pour identifier le cache des éditeurs
const EDITEURS_QUERY_KEY = 'editeurs';

/**
 * Hook personnalisé pour récupérer et mettre en cache la liste des éditeurs.
 * * Ce hook est utilisé pour peupler la liste déroulante "Éditeur" dans DocumentForm.
 * * @returns {object} Un objet contenant les données (data), l'état de chargement (isLoading), et l'erreur (error).
 */
export const useEditeurs = () => {
  return useQuery({
    queryKey: [EDITEURS_QUERY_KEY], // La clé de cache
    queryFn: getEditeurs,           // La fonction d'appel API
    
    // Options de mise en cache (optionnel : garde les données fraîches pendant 5 minutes)
    staleTime: 1000 * 60 * 5, 
  });
};
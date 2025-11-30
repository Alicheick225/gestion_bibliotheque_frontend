import { useQuery } from '@tanstack/react-query';
import { getAuteurs } from '../api/auteursApi'; // ⬅️ Le lien est ici !

// La clé unique pour identifier la requête dans le cache de TanStack Query
const AUTEURS_QUERY_KEY = 'auteurs';

/**
 * Hook personnalisé pour récupérer et mettre en cache la liste des auteurs.
 * @returns {object} Un objet contenant les données, l'état de chargement et l'erreur.
 */
export const useAuteurs = () => {
  return useQuery({
    queryKey: [AUTEURS_QUERY_KEY], // ⬅️ La clé de cache
    queryFn: getAuteurs,           // ⬅️ La fonction qui appelle l'API (du fichier auteursApi.js)
    
    // 💡 Options de mise en cache (optionnel mais recommandé pour les listes statiques)
    staleTime: 1000 * 60 * 5, // Les données sont considérées "fraîches" pendant 5 minutes
    // initialData: [] // Vous pouvez fournir des données initiales si nécessaire
  });
};

// Si vous aviez d'autres opérations, leurs mutations seraient définies ici (ex: useCreateAuteur)
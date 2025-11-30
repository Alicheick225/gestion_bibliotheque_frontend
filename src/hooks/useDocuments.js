import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getDocuments, createDocument } from '../api/documentsApi';

// Clé unique pour identifier le cache des documents
const DOCUMENTS_QUERY_KEY = 'documents'; 

/**
 * Hook pour récupérer la liste des documents
 */
export const useDocuments = () => {
  return useQuery({
    queryKey: [DOCUMENTS_QUERY_KEY], // La clé du cache
    queryFn: getDocuments,           // La fonction API à appeler
  });
  // Ce hook retourne : { data, isLoading, isError, error, refetch, ... }
};

/**
 * Hook pour créer un nouveau document
 */
export const useCreateDocument = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createDocument, // La fonction API pour créer
    
    // Au succès de la mutation (POST), nous invalidons le cache de la liste.
    // Cela force React Query à re-télécharger la liste des documents,
    // garantissant que la nouvelle entrée est visible.
    onSuccess: () => {
      // Invalider et refetch (recharger) la liste des documents
      queryClient.invalidateQueries({ queryKey: [DOCUMENTS_QUERY_KEY] });
      // On peut aussi ajouter un message de succès ici
    },
    // Vous pouvez aussi ajouter onError pour gérer les erreurs
  });
};

// ... Ajoutez useUpdateDocument et useDeleteDocument, ils sont similaires à useCreateDocument
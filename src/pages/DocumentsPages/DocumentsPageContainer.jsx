import React, { useState } from 'react';
import { Container, Typography, Alert, Box } from '@mui/material';
import DocumentList from '../../components/DocumentList';
import DocumentForm from '../../components/DocumentForm'; 

// Importez les hooks de vos opérations CRUD principales (C, U, D)
import { useDocuments, useCreateDocument } from '../../hooks/useDocuments'; 

// ⬅️ AJOUTEZ L'IMPORT DES HOOKS DE DONNÉES DE RÉFÉRENCE ICI
import { useAuteurs } from '../../hooks/useAuteurs'; 
// Importez/créez ces hooks si ce n'est pas déjà fait !
import { useEditeurs } from '../../hooks/useEditeurs';
import { useCategories } from '../../hooks/useCategories';


// Composant Conteneur/Smart Component
const DocumentsPageContainer = () => {

  const [documentToEdit, setDocumentToEdit] = useState(null);
  
  // 1. UTILISATION DU HOOK POUR LA LECTURE (GET)
  const { data: documents, isLoading, isError, error } = useDocuments();

  // 2. UTILISATION DU HOOK POUR LA MUTATION (POST)
  const createMutation = useCreateDocument();

    // ⬅️ UTILISATION DES HOOKS DE RÉFÉRENCE POUR LES LISTES DÉROULANTES
    
    const { 
        data: auteurs = [], // Initialise à un tableau vide pour éviter les erreurs
        isLoading: isAuteursLoading 
    } = useAuteurs();

    const { 
        data: editeurs = [], 
        isLoading: isEditeursLoading 
    } = useEditeurs();
    
    const { 
        data: categories = [], 
        isLoading: isCategoriesLoading 
    } = useCategories();
    
  // Gère l'édition (simple état local)
  const handleEdit = (doc) => {
    setDocumentToEdit(doc);
  };

  // Gère la suppression (logique similaire à la création/mutation)
  const handleDelete = (documentId) => {
    if (!window.confirm("Êtes-vous sûr de vouloir supprimer ce document ?")) return;
    // Ici, vous appelleriez useDeleteDocument().mutate(documentId);
    console.log(`Supprimer le document avec l'ID: ${documentId}`);
  };

  // Gestion de la soumission du formulaire (création/édition)
  const handleFormSubmit = (formData) => {
    if (!formData) {
        setDocumentToEdit(null); // Annuler l'édition
        return;
    }
    
    // Si c'est un document à créer
    if (!formData.id) {
        createMutation.mutate(formData, {
            onSuccess: () => {
                alert('Document créé avec succès !');
                setDocumentToEdit(null); // Réinitialiser le formulaire
            },
            onError: (err) => {
                alert(`Erreur lors de la création : ${err.message}`);
            },
        });
    } else {
        // Logique d'édition (utiliser un useUpdateDocument() ici)
        console.log("Mise à jour du document :", formData);
    }
  };

return (
    // Utilisez un Container pour centrer et limiter la largeur
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" component="h2" gutterBottom>
        📚 Gestion des Documents de la Bibliothèque
      </Typography>
      
      {/* Le formulaire est stylé avec Paper */}
      <DocumentForm 
        documentToEdit={documentToEdit}
        onSubmit={handleFormSubmit}
        isSubmitting={createMutation.isPending}
        auteurs={auteurs}
        editeurs={editeurs}
        categories={categories}
      />
      
      <Typography variant="h6" component="h3" sx={{ mt: 5, mb: 2 }}>
        Liste des Documents
      </Typography>
      
      {/* La liste utilise TableContainer/Paper */}
      <DocumentList
        documents={documents} 
        isLoading={isLoading}
        error={isError ? error.message : null}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </Container>
  );
};

export default DocumentsPageContainer;
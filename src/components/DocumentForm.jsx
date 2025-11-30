import React, { useState, useEffect } from 'react';
import { 
  TextField, Button, Box, Typography, Paper, Grid,
  FormControl, InputLabel, Select, MenuItem, Checkbox, 
  FormControlLabel, 
} from '@mui/material';

// Schéma initial basé sur DocumentBase
const initialDocumentState = {
  titre: '',
  editeur_id: '',       // Doit être initialisé à une chaîne ou null pour le Select
  annee_publication: '',
  categorie_id: '',     // Doit être initialisé à une chaîne ou null pour le Select
  auteur_ids: [],       // Liste vide pour le Select multiple
  resume: '',
  disponible: true,     // Basé sur DocumentCreate
};

/**
 * Composant de formulaire pour la création ou l'édition d'un document.
 * * @param {object} props
 * @param {object} props.documentToEdit - Document à éditer.
 * @param {function} props.onSubmit - Fonction appelée à la soumission.
 * @param {boolean} props.isSubmitting - Indique si une soumission est en cours.
 * @param {object[]} props.editeurs - Liste des éditeurs ({id, nom}).
 * @param {object[]} props.categories - Liste des catégories ({id, nom}).
 * @param {object[]} props.auteurs - Liste des auteurs ({id, nom}).
 */
const DocumentForm = ({ documentToEdit, onSubmit, isSubmitting, editeurs = [], categories = [], auteurs = [] }) => {
  const [formData, setFormData] = useState(initialDocumentState);

  // Mettre à jour l'état du formulaire si un document à éditer est passé
  useEffect(() => {
    if (documentToEdit) {
      setFormData({
        ...documentToEdit,
        // Assurez-vous que les IDs sont bien définis pour les Selects
        editeur_id: documentToEdit.editeur_id || '',
        categorie_id: documentToEdit.categorie_id || '',
        // Assurez-vous que auteur_ids est un tableau, même s'il est null/undefined
        auteur_ids: documentToEdit.auteur_ids || [], 
      });
    } else {
      setFormData(initialDocumentState);
    }
  }, [documentToEdit]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    
    // Gérer spécifiquement le Select multiple pour les auteurs
    if (name === 'auteur_ids' && Array.isArray(value)) {
        setFormData(prev => ({ ...prev, [name]: value }));
    } 
    // Gérer la case à cocher 'disponible'
    else if (type === 'checkbox') {
        setFormData(prev => ({ ...prev, [name]: checked }));
    }
    // Gérer les autres champs (texte, select simple)
    else {
        setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Nettoyage final avant soumission
    const dataToSend = { ...formData };
    
    // Convertir annee_publication en nombre si non vide
    if (dataToSend.annee_publication) {
        dataToSend.annee_publication = parseInt(dataToSend.annee_publication, 10);
    }
    
    // Envoyer les données au conteneur (qui gère l'API)
    onSubmit(dataToSend);
  };

  return (
    <Paper elevation={3} sx={{ padding: 3, marginBottom: 4 }}>
      <Typography variant="h5" component="h3" gutterBottom>
        {documentToEdit ? '✏️ Modifier le Document' : '➕ Ajouter un Nouveau Document'}
      </Typography>

      <Box component="form" onSubmit={handleSubmit} sx={{ mt: 2 }}>
        <Grid container spacing={3}>
          
          {/* TITRE */}
          <Grid item xs={12}>
            <TextField
              fullWidth
              required
              label="Titre du Document"
              name="titre"
              value={formData.titre}
              onChange={handleChange}
              variant="outlined"
            />
          </Grid>


          {/* ÉDITEUR (Select simple) */}
          <Grid item xs={12} sm={6}>
            <FormControl fullWidth required>
              <InputLabel id="editeur-label">Éditeur</InputLabel>
              <Select
                labelId="editeur-label"
                label="Éditeur"
                name="editeur_id"
                value={formData.editeur_id}
                onChange={handleChange}
              >
                <MenuItem value="">
                  <em>Aucun</em>
                </MenuItem>
                {editeurs.map(editeur => (
                  <MenuItem key={editeur.id} value={editeur.id}>
                    {editeur.nom}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>


          {/* CATÉGORIE (Select simple) */}
          <Grid item xs={12} sm={6}>
            <FormControl fullWidth required>
              <InputLabel id="categorie-label">Catégorie</InputLabel>
              <Select
                labelId="categorie-label"
                label="Catégorie"
                name="categorie_id"
                value={formData.categorie_id}
                onChange={handleChange}
              >
                 <MenuItem value="">
                  <em>Aucune</em>
                </MenuItem>
                {categories.map(cat => (
                  <MenuItem key={cat.id} value={cat.id}>
                    {cat.nom}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>

          {/* AUTEURS (Select multiple) */}
          <Grid item xs={12} sm={6}>
            <FormControl fullWidth>
              <InputLabel id="auteurs-label">Auteurs</InputLabel>
              <Select
                labelId="auteurs-label"
                label="Auteurs"
                name="auteur_ids"
                multiple
                value={formData.auteur_ids}
                onChange={handleChange}
                // Afficher le nom des auteurs sélectionnés (optionnel)
                renderValue={(selected) => selected.map(id => auteurs.find(a => a.id === id)?.nom).filter(Boolean).join(', ')}
              >
                {auteurs.map(auteur => (
                  <MenuItem key={auteur.id} value={auteur.id}>
                    <Checkbox checked={formData.auteur_ids.indexOf(auteur.id) > -1} />
                    {auteur.nom}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>
          
          {/* ANNÉE DE PUBLICATION */}
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="Année de publication"
              name="annee_publication"
              type="number"
              value={formData.annee_publication}
              onChange={handleChange}
              variant="outlined"
              inputProps={{ maxLength: 4 }} // Limite visuelle pour l'année
            />
          </Grid>
          
          {/* RÉSUMÉ */}
          <Grid item xs={12}>
            <TextField
              fullWidth
              label="Résumé / Description"
              name="resume"
              value={formData.resume}
              onChange={handleChange}
              multiline
              rows={3}
              variant="outlined"
            />
          </Grid>

          {/* DISPONIBLE (Checkbox) */}
          <Grid item xs={12}>
            <FormControlLabel
              control={
                <Checkbox
                  checked={formData.disponible}
                  onChange={handleChange}
                  name="disponible"
                  color="primary"
                />
              }
              label="Document disponible pour l'emprunt"
            />
          </Grid>

          {/* Boutons d'action */}
          <Grid item xs={12} sx={{ display: 'flex', gap: 2, mt: 2 }}>
            <Button 
              type="submit"
              variant="contained"
              color="primary"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Envoi...' : (documentToEdit ? 'Sauvegarder' : 'Ajouter le Document')}
            </Button>
            
            {documentToEdit && (
              <Button 
                variant="outlined"
                color="secondary"
                onClick={() => onSubmit(null)} 
              >
                Annuler
              </Button>
            )}
          </Grid>
        </Grid>
      </Box>
    </Paper>
  );
};

export default DocumentForm;
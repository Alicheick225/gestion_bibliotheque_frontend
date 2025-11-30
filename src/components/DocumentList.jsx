import React from 'react';
import { 
  Paper, Table, TableBody, TableCell, TableContainer, 
  TableHead, TableRow, Typography, Button, Box, CircularProgress 
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';

const DocumentList = ({ documents, onEdit, onDelete, isLoading, error }) => {
  
  if (isLoading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 5 }}>
        <CircularProgress /> {/* Indicateur de chargement MUI */}
      </Box>
    );
  }

  if (error) {
    return (
      <Typography color="error" variant="body1" sx={{ p: 3 }}>
        ❌ Erreur de chargement : {error}
      </Typography>
    );
  }
  
  if (!documents || documents.length === 0) {
    return (
      <Typography variant="body1" sx={{ p: 3, textAlign: 'center' }}>
        Aucun document n'a été trouvé dans la bibliothèque.
      </Typography>
    );
  }

  return (
    <TableContainer component={Paper} elevation={3}>
      <Table sx={{ minWidth: 650 }} aria-label="table des documents">
        <TableHead>
          <TableRow sx={{ backgroundColor: 'primary.light' }}>
            <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Titre</TableCell>
            <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Auteur</TableCell>
            <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>ISBN</TableCell>
            <TableCell sx={{ color: 'white', fontWeight: 'bold' }} align="right">Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {documents.map((doc) => (
            <TableRow
              key={doc.id}
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell component="th" scope="row">{doc.titre}</TableCell>
              <TableCell>{doc.auteur}</TableCell>
              <TableCell>{doc.isbn}</TableCell>
              <TableCell align="right" sx={{ whiteSpace: 'nowrap' }}>
                <Button 
                  onClick={() => onEdit(doc)}
                  startIcon={<EditIcon />}
                  size="small"
                  sx={{ mr: 1 }}
                >
                  Modifier
                </Button>
                <Button 
                  onClick={() => onDelete(doc.id)}
                  startIcon={<DeleteIcon />}
                  color="error"
                  size="small"
                >
                  Supprimer
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default DocumentList;
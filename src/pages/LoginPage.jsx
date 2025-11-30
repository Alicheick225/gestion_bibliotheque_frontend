import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
// Import des composants MUI
import { TextField, Button, Box, Typography, Container, Alert } from '@mui/material'; 

const LoginPage = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState(null);
  const { login } = useAuth(); 

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoginError(null);
    try {
        await login({ username, password });
    } catch (err) {
        setLoginError(err.message);
    }
  };

  return (
    <Container component="main" maxWidth="xs" margin = "auto">
      <Box 
        sx={{
          marginTop: 8,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          padding: 3,
          boxShadow: 3, // Ajoute une ombre pour un look professionnel
          borderRadius: 2,
          p: { xs: 2, md: 4 }, 
          margin: 'auto', // Assure le centrage vertical et horizontal si Container n'est pas utilis,
        }}
      >
        <Typography component="h1" variant="h5" gutterBottom>
          🔒 Connexion
        </Typography>

        {loginError && <Alert severity="error" sx={{ width: '100%', mb: 2 }}>{loginError}</Alert>}
        
        <Box component="form" onSubmit={handleSubmit} noValidate sx={{ mt: 1 }}>
          <TextField
            margin="normal"
            required
            fullWidth
            id="username"
            label="Nom d'utilisateur"
            name="username"
            autoComplete="username"
            autoFocus
            value={username} 
            onChange={(e) => setUsername(e.target.value)}
          />
          <TextField
            margin="normal"
            required
            fullWidth
            name="password"
            label="Mot de passe"
            type="password"
            id="password"
            autoComplete="current-password"
            value={password} 
            onChange={(e) => setPassword(e.target.value)}
          />
          <Button
            type="submit"
            fullWidth
            variant="contained"
            sx={{ mt: 3, mb: 2 }}
          >
            Se connecter
          </Button>
        </Box>
      </Box>
    </Container>
  );
};

export default LoginPage;
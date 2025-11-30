import React, { createContext, useState, useContext, useMemo, useEffect } from 'react';
import { getToken, setAuthData, removeAuthData } from '../services/authService';
// Remplacez par votre fonction d'appel API de connexion si elle est séparée.
import api from '../api/documentsApi'; 

// 1. Création du Contexte
const AuthContext = createContext(null);

// 2. Le Fournisseur de Contexte (Le "Magasin" d'état)
export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(getToken());
  const [user, setUser] = useState(null); // Informations utilisateur, si disponibles
  const [isLoading, setIsLoading] = useState(true);

  // Charger l'état initial au montage (pour gérer l'état 'connecté' au rechargement de la page)
  useEffect(() => {
    // Dans un cas réel, vous vérifieriez ici la validité du token.
    // Pour le MVP, on se base uniquement sur la présence du token.
    if (token) {
        // Optionnel : récupérer les détails utilisateur à partir d'une API ou du localStorage
        // setUser(JSON.parse(localStorage.getItem('currentUser')));
    }
    setIsLoading(false);
  }, [token]);

  // Fonction de connexion
  const login = async (credentials) => {
    // 1. Appel à l'API FastAPI pour l'authentification
    // Exemple simple (ajustez selon votre endpoint et la réponse)

    // 1. Adapter les identifiants au format x-www-form-urlencoded
    const formData = new URLSearchParams();
    formData.append('username', credentials.username);
    formData.append('password', credentials.password);

    try {
        // 2. Appel à l'API. Notez l'URL complète si vous n'utilisez pas de base url.
        // On envoie formData au lieu d'un objet JSON.
        const response = await api.post('users/auth/token', formData, {
            // 3. IMPORTANT : Surchargez l'en-tête Content-Type pour le formulaire
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
                // Le token d'autorisation est souvent omis pour l'endpoint de connexion
                'Authorization': undefined, 
            },
        });

      const { access_token, user_info } = response.data;
      // 2. Stocker le token et mettre à jour l'état local/global
      setAuthData(access_token, user_info);
      setToken(access_token);
      setUser(user_info);
      return true;
    } catch (error) {
      console.error("Échec de la connexion", error);
      // Gérer l'erreur (ex: afficher un message)
      throw new Error("Nom d'utilisateur ou mot de passe incorrect.");
    }
  };

  // Fonction de déconnexion
  const logout = () => {
    removeAuthData();
    setToken(null);
    setUser(null);
  };

  // 3. Définir les valeurs qui seront fournies aux composants enfants
  const contextValue = useMemo(() => ({
    token,
    user,
    isAuthenticated: !!token,
    isLoading,
    login,
    logout,
  }), [token, user, isLoading]);

  return (
    <AuthContext.Provider value={contextValue}>
      {children}
    </AuthContext.Provider>
  );
};

// 4. Hook personnalisé pour utiliser le contexte facilement
export const useAuth = () => {
  return useContext(AuthContext);
};
// src/api/documentsApi.js
import axios from 'axios';
import { getToken, removeAuthData } from '../services/authService'; // Import des fonctions de service

const API_BASE_URL = 'http://localhost:8000/api/v1';

// 1. Créez une instance d'Axios
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// 2. Ajoutez l'intercepteur de requête
api.interceptors.request.use(
  (config) => {
    const token = getToken(); // Récupère le token
    
    // Si un token existe, ajoutez-le à l'en-tête Authorization
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// 3. Ajoutez l'intercepteur de réponse pour gérer l'expiration
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Vérifie si la réponse est une erreur 401 (Unauthorized)
    if (error.response && error.response.status === 401) {
      console.log('Token expiré ou non valide. Déconnexion de l\'utilisateur.');
      
      // Ici, vous devez déclencher une déconnexion globale dans votre application React
      // Redirection vers la page de connexion, suppression du token, etc.
      removeAuthData(); 
      // Optionnel : Rediriger l'utilisateur vers la page de login
      // window.location.href = '/login'; 
    }
    return Promise.reject(error);
  }
);

// --- Fonctions API révisées ---

export const getDocuments = async () => {
  // Utilisez l'instance 'api' interceptée, pas axios.get()
  const response = await api.get('/documents/');
  return response.data; 
};

export const createDocument = async (documentData) => {
  const response = await api.post('/documents/', documentData);
  return response.data;
};

// Exporte l'instance pour d'autres besoins spécifiques (login, etc.)
export default api;
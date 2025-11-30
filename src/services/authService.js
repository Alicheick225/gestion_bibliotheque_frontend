const TOKEN_KEY = 'authToken';
const USER_KEY = 'currentUser';

/**
 * Stocke le token et les informations de l'utilisateur après la connexion.
 */
export const setAuthData = (token, user) => {
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(USER_KEY, JSON.stringify(user));
};

/**
 * Récupère le token stocké (pour l'ajouter aux en-têtes).
 */
export const getToken = () => {
  return localStorage.getItem(TOKEN_KEY);
};

/**
 * Supprime le token et les données utilisateur (pour la déconnexion).
 */
export const removeAuthData = () => {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
};

/**
 * Vérifie si l'utilisateur est connecté (MVP simple).
 */
export const isAuthenticated = () => {
  return !!getToken();
};
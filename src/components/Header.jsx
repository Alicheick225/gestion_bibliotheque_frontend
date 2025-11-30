import React from 'react';
import { useAuth } from '../context/AuthContext';

const Header = () => {
  const { isAuthenticated, user, logout } = useAuth(); // Récupère l'état et la fonction 'logout'

  return (
    <header>
      <h1>Ma Bibliothèque</h1>
      {isAuthenticated && (
        <nav>
          <span>Bienvenue, {user ? user.nom : 'Membre'}</span>
          <button onClick={logout}>Se déconnecter</button>
        </nav>
      )}
    </header>
  );
};

export default Header;
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AuthProvider } from './context/AuthContext'; // Import du AuthProvider
import DocumentsPageContainer from './pages/DocumentsPages';
import LoginPage from './pages/LoginPage'; // Composant à créer
import { useAuth } from './context/AuthContext.jsx';

const queryClient = new QueryClient();

function App() {
  return (
    // Le AuthProvider doit envelopper toute la structure
    <AuthProvider> 
      <QueryClientProvider client={queryClient}>
        <div className="App">
          <Router /> 
        </div>
      </QueryClientProvider>
    </AuthProvider>
  );
}

// Un composant simple pour gérer le routage (sans dépendance externe comme react-router-dom)
const Router = () => {
    const { isAuthenticated, isLoading } = useAuth();

    if (isLoading) {
        return <div>Chargement de la session...</div>;
    }

    // Si authentifié, montrer l'application (ex: DocumentsPage)
    if (isAuthenticated) {
        return <DocumentsPageContainer />;
    }
    
    // Sinon, montrer la page de connexion
    return <LoginPage />;
};

export default App;


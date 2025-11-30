import { setupServer } from 'msw/node';
import { handlers } from './handlers';

// Crée et exporte le serveur en utilisant les handlers définis.
export const server = setupServer(...handlers);
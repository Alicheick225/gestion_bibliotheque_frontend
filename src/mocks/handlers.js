import { http, HttpResponse } from 'msw';

const API_BASE_URL = 'http://localhost:8000';

const mockDocuments = [
  { id: 101, titre: 'Livre Mocké', auteur: 'M. Test', isbn: 'TEST001' },
];

export const handlers = [
  // 1. Réussite de la récupération des documents
  http.get(`${API_BASE_URL}/documents/`, () => {
    return HttpResponse.json(mockDocuments);
  }),
  
  // 2. Réussite de la connexion
  http.post(`${API_BASE_URL}/auth/login`, () => {
    return HttpResponse.json({ 
      access_token: 'valid-test-token', 
      user_info: { nom: 'Alice', id: 1 } 
    }, { status: 200 });
  }),
  
  // 3. Échec de la connexion (pour tester le cas d'erreur)
  http.post(`${API_BASE_URL}/auth/login-fail`, () => {
    return HttpResponse.json({ detail: "Invalid credentials" }, { status: 401 });
  }),
];
const BASE_URL = 'http://localhost:8000/api/v1';

export const apiFetch = async (endpoint, options = {}) => {
    const token = localStorage.getItem('token');
    
    // Verificăm dacă body-ul este de tip FormData (pentru fisiere/imagini)
    const isFormData = options.body instanceof FormData;

    const headers = {
        'Accept': 'application/json',
        ...options.headers,
    };

    // Adăugăm application/json DOAR dacă NU trimitem fisiere
    if (!isFormData) {
        headers['Content-Type'] = 'application/json';
    }

    if (token) {
        headers['Authorization'] = `Bearer ${token}`;
    }

    const response = await fetch(`${BASE_URL}${endpoint}`, {
        ...options,
        headers,
    });

    // Gestionare automată pentru token expirat / neautorizat
    if (response.status === 401) {
        localStorage.removeItem('token');
        window.location.href = '/login';
    }

    const data = await response.json();
    
    if (!response.ok) {
        throw new Error(data.message || data.error || 'A apărut o eroare la cererea API.');
    }

    return data;
};
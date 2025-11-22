import axios from 'axios';

// Usando proxy de Vite - las peticiones a /api se redirigen automáticamente
const categoriaApi = axios.create({
  baseURL: '',
  headers: {
    'Content-Type': 'application/json',
  },
});

const productoApi = axios.create({
  baseURL: '',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Categorías API
export const categoriaAPI = {
  getAll: () => categoriaApi.get('/api/categorias'),
  getById: (id) => categoriaApi.get(`/api/categorias/${id}`),
  create: (categoria) => categoriaApi.post('/api/categorias', categoria),
  update: (id, categoria) => categoriaApi.put(`/api/categorias/${id}`, categoria),
  delete: (id) => categoriaApi.delete(`/api/categorias/${id}`),
};

// Productos API
export const productoAPI = {
  getAll: () => productoApi.get('/api/productos'),
  getById: (id) => productoApi.get(`/api/productos/${id}`),
  create: (producto) => productoApi.post('/api/productos', producto),
  update: (id, producto) => productoApi.put(`/api/productos/${id}`, producto),
  delete: (id) => productoApi.delete(`/api/productos/${id}`),
};

export default categoriaApi;

import axios from 'axios';
import { Evento, FiltrosEvento } from '../types/evento';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor para tratamento de erros
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('Erro na API:', error);
    return Promise.reject(error);
  }
);

export const eventosAPI = {
  // Listar eventos com filtros
  listar: async (filtros?: FiltrosEvento) => {
    const { data } = await api.get<{ eventos: Evento[]; metadata: any }>('/eventos', {
      params: filtros,
    });
    return data;
  },

  // Buscar evento por ID
  buscarPorId: async (id: string) => {
    const { data } = await api.get<Evento>(`/eventos/${id}`);
    return data;
  },

  // Buscar eventos próximos
  buscarProximos: async (latitude: number, longitude: number, raio = 5) => {
    const { data } = await api.get<{ eventos: Evento[]; metadata: any }>('/eventos/proximos', {
      params: { lat: latitude, lng: longitude, raio },
    });
    return data;
  },

  // Buscar eventos recomendados
  buscarRecomendados: async (latitude: number, longitude: number, limit = 10) => {
    const { data } = await api.get<{ eventos: Evento[] }>('/eventos/recomendados', {
      params: { lat: latitude, lng: longitude, limit },
    });
    return data;
  },

  // Criar novo evento
  criar: async (evento: Partial<Evento>) => {
    const { data } = await api.post<Evento>('/eventos', evento);
    return data;
  },

  // Atualizar evento
  atualizar: async (id: string, evento: Partial<Evento>) => {
    const { data } = await api.put<Evento>(`/eventos/${id}`, evento);
    return data;
  },

  // Deletar evento
  deletar: async (id: string) => {
    await api.delete(`/eventos/${id}`);
  },
};

export default api;

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import axios from 'axios';

interface Usuario {
  id: string;
  nome: string;
  email: string;
}

interface AuthState {
  usuario: Usuario | null;
  token: string | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  registrar: (nome: string, email: string, password: string) => Promise<void>;
  logout: () => void;
  atualizarUsuario: (usuario: Usuario) => void;
}

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      usuario: null,
      token: null,
      isAuthenticated: false,

      login: async (email: string, password: string) => {
        try {
          const response = await axios.post(`${API_URL}/auth/login`, {
            email,
            password,
          });

          const { usuario, token } = response.data;

          // Configurar token no axios
          axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;

          set({
            usuario,
            token,
            isAuthenticated: true,
          });
        } catch (error: any) {
          throw new Error(
            error.response?.data?.error || 'Erro ao fazer login'
          );
        }
      },

      registrar: async (nome: string, email: string, password: string) => {
        try {
          const response = await axios.post(`${API_URL}/auth/register`, {
            nome,
            email,
            password,
          });

          const { usuario, token } = response.data;

          // Configurar token no axios
          axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;

          set({
            usuario,
            token,
            isAuthenticated: true,
          });
        } catch (error: any) {
          throw new Error(
            error.response?.data?.error || 'Erro ao registrar'
          );
        }
      },

      logout: () => {
        // Remover token do axios
        delete axios.defaults.headers.common['Authorization'];

        set({
          usuario: null,
          token: null,
          isAuthenticated: false,
        });
      },

      atualizarUsuario: (usuario: Usuario) => {
        set({ usuario });
      },
    }),
    {
      name: 'auth-storage', // Nome da chave no localStorage
    }
  )
);

// Configurar token ao carregar o app
const token = useAuthStore.getState().token;
if (token) {
  axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
}

import { Router } from 'express';
import {
  registrar,
  login,
  obterUsuarioAtual,
  atualizarPerfil,
  alterarSenha,
} from '../controllers/auth.controller';
import { authMiddleware } from '../middlewares/auth.middleware';

const router = Router();

// Rotas públicas
router.post('/register', registrar);
router.post('/login', login);

// Rotas protegidas (requerem autenticação)
router.get('/me', authMiddleware, obterUsuarioAtual);
router.put('/profile', authMiddleware, atualizarPerfil);
router.post('/change-password', authMiddleware, alterarSenha);

export default router;

import { Router } from 'express';
import {
  listarEventos,
  eventosProximos,
  eventosRecomendados,
  buscarEventoPorId,
  criarEvento,
  atualizarEvento,
  deletarEvento
} from '../controllers/eventos.controller';

const router = Router();

// Rotas públicas
router.get('/', listarEventos);
router.get('/proximos', eventosProximos);
router.get('/recomendados', eventosRecomendados);
router.get('/:id', buscarEventoPorId);

// Rotas protegidas (adicionar middleware de autenticação depois)
router.post('/', criarEvento);
router.put('/:id', atualizarEvento);
router.delete('/:id', deletarEvento);

export default router;

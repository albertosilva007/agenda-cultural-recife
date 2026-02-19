import express, { Application, Request, Response, NextFunction } from 'express';
import cors from 'cors';
import morgan from 'morgan';
import dotenv from 'dotenv';
import JobScheduler from './jobs/scheduler';

// Carregar variáveis de ambiente
dotenv.config();

// Importar rotas
import eventosRoutes from './routes/eventos.routes';
import authRoutes from './routes/auth.routes';

// Configuração do app
const app: Application = express();
const PORT = process.env.PORT || 3001;

// Middlewares globais
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));

// Rotas
app.get('/health', (req: Request, res: Response) => {
  res.json({ 
    status: 'ok', 
    message: 'API Agenda Cultural Recife está rodando!',
    timestamp: new Date().toISOString()
  });
});

// Rotas da aplicação
app.use('/api/eventos', eventosRoutes);
app.use('/api/auth', authRoutes);

// Middleware de erro global
app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
  console.error('Erro:', err);
  res.status(500).json({
    error: 'Erro interno do servidor',
    message: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
});

// Rota 404
app.use((req: Request, res: Response) => {
  res.status(404).json({ error: 'Rota não encontrada' });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando na porta ${PORT}`);
  console.log(`🌍 Ambiente: ${process.env.NODE_ENV}`);
  console.log(`📍 Health check: http://localhost:${PORT}/health`);
  
  // Iniciar jobs agendados
  if (process.env.ENABLE_JOBS !== 'false') {
    JobScheduler.iniciar();
  }
});

export default app;

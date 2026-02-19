import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { calcularDistancia, calcularScoreRecomendacao } from '../utils/geo.utils';

const prisma = new PrismaClient();

// GET /api/eventos - Listar eventos com filtros
export const listarEventos = async (req: Request, res: Response) => {
  try {
    const {
      tipo,
      bairro,
      ehGratuito,
      dataInicio,
      dataFim,
      limit = '50',
      offset = '0'
    } = req.query;

    const filtros: any = {
      ativo: true
    };

    if (tipo) filtros.tipo = tipo;
    if (bairro) filtros.localBairro = bairro;
    if (ehGratuito !== undefined) filtros.ehGratuito = ehGratuito === 'true';
    if (dataInicio) {
      filtros.dataInicio = { gte: new Date(dataInicio as string) };
    }
    if (dataFim) {
      filtros.dataFim = { lte: new Date(dataFim as string) };
    }

    const eventos = await prisma.evento.findMany({
      where: filtros,
      take: parseInt(limit as string),
      skip: parseInt(offset as string),
      orderBy: { dataInicio: 'asc' }
    });

    const total = await prisma.evento.count({ where: filtros });

    res.json({
      eventos,
      metadata: {
        total,
        limit: parseInt(limit as string),
        offset: parseInt(offset as string)
      }
    });
  } catch (error) {
    console.error('Erro ao listar eventos:', error);
    res.status(500).json({ error: 'Erro ao buscar eventos' });
  }
};

// GET /api/eventos/proximos - Buscar eventos próximos à localização do usuário
export const eventosProximos = async (req: Request, res: Response) => {
  try {
    const { lat, lng, raio = '5' } = req.query;

    if (!lat || !lng) {
      return res.status(400).json({ 
        error: 'Latitude e longitude são obrigatórias' 
      });
    }

    const latitude = parseFloat(lat as string);
    const longitude = parseFloat(lng as string);
    const raioKm = parseFloat(raio as string);

    // Buscar todos os eventos ativos
    const todosEventos = await prisma.evento.findMany({
      where: {
        ativo: true,
        dataInicio: { gte: new Date() }
      }
    });

    // Filtrar eventos dentro do raio
    const eventosProximos = todosEventos
      .map(evento => ({
        ...evento,
        distancia: calcularDistancia(
          latitude,
          longitude,
          evento.latitude,
          evento.longitude
        )
      }))
      .filter(evento => evento.distancia <= raioKm)
      .sort((a, b) => a.distancia - b.distancia);

    res.json({
      eventos: eventosProximos,
      metadata: {
        total: eventosProximos.length,
        raio: raioKm,
        centro: { latitude, longitude }
      }
    });
  } catch (error) {
    console.error('Erro ao buscar eventos próximos:', error);
    res.status(500).json({ error: 'Erro ao buscar eventos próximos' });
  }
};

// GET /api/eventos/recomendados - Sistema de recomendação
export const eventosRecomendados = async (req: Request, res: Response) => {
  try {
    const { lat, lng, limit = '10' } = req.query;

    if (!lat || !lng) {
      return res.status(400).json({ 
        error: 'Latitude e longitude são obrigatórias' 
      });
    }

    const latitude = parseFloat(lat as string);
    const longitude = parseFloat(lng as string);

    // Buscar eventos futuros
    const eventos = await prisma.evento.findMany({
      where: {
        ativo: true,
        dataInicio: { gte: new Date() }
      }
    });

    // Calcular score de recomendação
    const eventosComScore = eventos
      .map(evento => ({
        ...evento,
        score: calcularScoreRecomendacao(evento, { latitude, longitude })
      }))
      .sort((a, b) => b.score - a.score)
      .slice(0, parseInt(limit as string));

    res.json({ eventos: eventosComScore });
  } catch (error) {
    console.error('Erro ao recomendar eventos:', error);
    res.status(500).json({ error: 'Erro ao recomendar eventos' });
  }
};

// GET /api/eventos/:id - Buscar evento por ID
export const buscarEventoPorId = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const evento = await prisma.evento.findUnique({
      where: { id }
    });

    if (!evento) {
      return res.status(404).json({ error: 'Evento não encontrado' });
    }

    // Incrementar visualizações
    await prisma.evento.update({
      where: { id },
      data: { visualizacoes: { increment: 1 } }
    });

    res.json(evento);
  } catch (error) {
    console.error('Erro ao buscar evento:', error);
    res.status(500).json({ error: 'Erro ao buscar evento' });
  }
};

// POST /api/eventos - Criar novo evento
export const criarEvento = async (req: Request, res: Response) => {
  try {
    const evento = await prisma.evento.create({
      data: req.body
    });

    res.status(201).json(evento);
  } catch (error) {
    console.error('Erro ao criar evento:', error);
    res.status(500).json({ error: 'Erro ao criar evento' });
  }
};

// PUT /api/eventos/:id - Atualizar evento
export const atualizarEvento = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const evento = await prisma.evento.update({
      where: { id },
      data: req.body
    });

    res.json(evento);
  } catch (error) {
    console.error('Erro ao atualizar evento:', error);
    res.status(500).json({ error: 'Erro ao atualizar evento' });
  }
};

// DELETE /api/eventos/:id - Deletar evento (soft delete)
export const deletarEvento = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    await prisma.evento.update({
      where: { id },
      data: { ativo: false }
    });

    res.status(204).send();
  } catch (error) {
    console.error('Erro ao deletar evento:', error);
    res.status(500).json({ error: 'Erro ao deletar evento' });
  }
};

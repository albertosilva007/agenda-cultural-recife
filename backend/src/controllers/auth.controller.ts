import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';
import { z } from 'zod';
import { gerarToken } from '../middlewares/auth.middleware';

const prisma = new PrismaClient();

// Schemas de validação com Zod
const registroSchema = z.object({
  nome: z.string().min(3, 'Nome deve ter no mínimo 3 caracteres'),
  email: z.string().email('Email inválido'),
  password: z.string().min(6, 'Senha deve ter no mínimo 6 caracteres'),
});

const loginSchema = z.object({
  email: z.string().email('Email inválido'),
  password: z.string().min(1, 'Senha é obrigatória'),
});

/**
 * POST /api/auth/register - Registrar novo usuário
 */
export const registrar = async (req: Request, res: Response) => {
  try {
    // Validar dados
    const validacao = registroSchema.safeParse(req.body);

    if (!validacao.success) {
      return res.status(400).json({
        error: 'Dados inválidos',
        detalhes: validacao.error.errors,
      });
    }

    const { nome, email, password } = validacao.data;

    // Verificar se email já existe
    const usuarioExistente = await prisma.user.findUnique({
      where: { email },
    });

    if (usuarioExistente) {
      return res.status(409).json({
        error: 'Email já cadastrado',
      });
    }

    // Hash da senha
    const senhaHash = await bcrypt.hash(password, 10);

    // Criar usuário
    const usuario = await prisma.user.create({
      data: {
        nome,
        email,
        password: senhaHash,
      },
      select: {
        id: true,
        nome: true,
        email: true,
        createdAt: true,
      },
    });

    // Gerar token
    const token = gerarToken({
      userId: usuario.id,
      email: usuario.email,
    });

    res.status(201).json({
      usuario,
      token,
    });
  } catch (error) {
    console.error('Erro ao registrar usuário:', error);
    res.status(500).json({ error: 'Erro ao criar usuário' });
  }
};

/**
 * POST /api/auth/login - Login
 */
export const login = async (req: Request, res: Response) => {
  try {
    // Validar dados
    const validacao = loginSchema.safeParse(req.body);

    if (!validacao.success) {
      return res.status(400).json({
        error: 'Dados inválidos',
        detalhes: validacao.error.errors,
      });
    }

    const { email, password } = validacao.data;

    // Buscar usuário
    const usuario = await prisma.user.findUnique({
      where: { email },
    });

    if (!usuario) {
      return res.status(401).json({
        error: 'Credenciais inválidas',
      });
    }

    // Verificar senha
    const senhaValida = await bcrypt.compare(password, usuario.password);

    if (!senhaValida) {
      return res.status(401).json({
        error: 'Credenciais inválidas',
      });
    }

    // Gerar token
    const token = gerarToken({
      userId: usuario.id,
      email: usuario.email,
    });

    res.json({
      usuario: {
        id: usuario.id,
        nome: usuario.nome,
        email: usuario.email,
        createdAt: usuario.createdAt,
      },
      token,
    });
  } catch (error) {
    console.error('Erro ao fazer login:', error);
    res.status(500).json({ error: 'Erro ao fazer login' });
  }
};

/**
 * GET /api/auth/me - Obter dados do usuário autenticado
 */
export const obterUsuarioAtual = async (req: Request, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({ error: 'Não autenticado' });
    }

    const usuario = await prisma.user.findUnique({
      where: { id: req.user.userId },
      select: {
        id: true,
        nome: true,
        email: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    if (!usuario) {
      return res.status(404).json({ error: 'Usuário não encontrado' });
    }

    res.json(usuario);
  } catch (error) {
    console.error('Erro ao obter usuário:', error);
    res.status(500).json({ error: 'Erro ao obter dados do usuário' });
  }
};

/**
 * PUT /api/auth/profile - Atualizar perfil
 */
export const atualizarPerfil = async (req: Request, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({ error: 'Não autenticado' });
    }

    const { nome } = req.body;

    const usuario = await prisma.user.update({
      where: { id: req.user.userId },
      data: { nome },
      select: {
        id: true,
        nome: true,
        email: true,
        updatedAt: true,
      },
    });

    res.json(usuario);
  } catch (error) {
    console.error('Erro ao atualizar perfil:', error);
    res.status(500).json({ error: 'Erro ao atualizar perfil' });
  }
};

/**
 * POST /api/auth/change-password - Alterar senha
 */
export const alterarSenha = async (req: Request, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({ error: 'Não autenticado' });
    }

    const { senhaAtual, novaSenha } = req.body;

    if (!senhaAtual || !novaSenha) {
      return res.status(400).json({
        error: 'Senha atual e nova senha são obrigatórias',
      });
    }

    if (novaSenha.length < 6) {
      return res.status(400).json({
        error: 'Nova senha deve ter no mínimo 6 caracteres',
      });
    }

    // Buscar usuário
    const usuario = await prisma.user.findUnique({
      where: { id: req.user.userId },
    });

    if (!usuario) {
      return res.status(404).json({ error: 'Usuário não encontrado' });
    }

    // Verificar senha atual
    const senhaValida = await bcrypt.compare(senhaAtual, usuario.password);

    if (!senhaValida) {
      return res.status(401).json({
        error: 'Senha atual incorreta',
      });
    }

    // Hash da nova senha
    const novaSenhaHash = await bcrypt.hash(novaSenha, 10);

    // Atualizar senha
    await prisma.user.update({
      where: { id: req.user.userId },
      data: { password: novaSenhaHash },
    });

    res.json({ message: 'Senha alterada com sucesso' });
  } catch (error) {
    console.error('Erro ao alterar senha:', error);
    res.status(500).json({ error: 'Erro ao alterar senha' });
  }
};

import cron from 'node-cron';
import { executarScraperInstagram } from '../services/instagram.scraper';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

/**
 * Agendador de Jobs para scrapers e tarefas periódicas
 */
export class JobScheduler {
  /**
   * Inicia todos os jobs agendados
   */
  static iniciar(): void {
    console.log('🕐 Iniciando agendador de jobs...');

    // Job 1: Scraper Instagram - A cada 6 horas
    cron.schedule('0 */6 * * *', async () => {
      console.log('\n🤖 Executando scraper Instagram (agendado)...');
      try {
        await executarScraperInstagram();
      } catch (error) {
        console.error('Erro no scraper Instagram:', error);
      }
    });

    // Job 2: Limpeza de eventos antigos - Diariamente às 3h
    cron.schedule('0 3 * * *', async () => {
      console.log('\n🧹 Limpando eventos antigos...');
      try {
        await this.limparEventosAntigos();
      } catch (error) {
        console.error('Erro ao limpar eventos:', error);
      }
    });

    // Job 3: Atualizar métricas - A cada hora
    cron.schedule('0 * * * *', async () => {
      console.log('\n📊 Atualizando métricas...');
      try {
        await this.atualizarMetricas();
      } catch (error) {
        console.error('Erro ao atualizar métricas:', error);
      }
    });

    console.log('✅ Jobs agendados com sucesso!');
    console.log('   - Scraper Instagram: a cada 6 horas');
    console.log('   - Limpeza de eventos: diariamente às 3h');
    console.log('   - Atualização de métricas: a cada hora');
  }

  /**
   * Remove eventos que já passaram há mais de 30 dias
   */
  private static async limparEventosAntigos(): Promise<void> {
    const dataLimite = new Date();
    dataLimite.setDate(dataLimite.getDate() - 30);

    const resultado = await prisma.evento.updateMany({
      where: {
        dataFim: {
          lt: dataLimite,
        },
        ativo: true,
      },
      data: {
        ativo: false,
      },
    });

    console.log(`   Eventos arquivados: ${resultado.count}`);
  }

  /**
   * Atualiza estatísticas e métricas do sistema
   */
  private static async atualizarMetricas(): Promise<void> {
    // Total de eventos ativos
    const totalAtivos = await prisma.evento.count({
      where: { ativo: true },
    });

    // Eventos gratuitos
    const totalGratuitos = await prisma.evento.count({
      where: { ativo: true, ehGratuito: true },
    });

    // Eventos da periferia
    const totalPeriferia = await prisma.evento.count({
      where: { ativo: true, ehPeriferia: true },
    });

    console.log('   Métricas atualizadas:');
    console.log(`   - Eventos ativos: ${totalAtivos}`);
    console.log(`   - Eventos gratuitos: ${totalGratuitos}`);
    console.log(`   - Eventos da periferia: ${totalPeriferia}`);
  }

  /**
   * Executa um job manualmente (para testes)
   */
  static async executarManual(job: 'scraper' | 'limpeza' | 'metricas'): Promise<void> {
    console.log(`\n▶️ Executando job manualmente: ${job}`);
    
    switch (job) {
      case 'scraper':
        await executarScraperInstagram();
        break;
      case 'limpeza':
        await this.limparEventosAntigos();
        break;
      case 'metricas':
        await this.atualizarMetricas();
        break;
    }
  }
}

// Exportar instância para usar no servidor
export default JobScheduler;

import axios from 'axios';
import { PrismaClient } from '@prisma/client';
import { extrairEventoComIA, detectarEventoDuplicado } from './ai.service';
import { determinarZonaRecife, ehAreaPeriferica } from '../utils/geo.utils';

const prisma = new PrismaClient();

/**
 * Scraper para Instagram
 * Usa a API não oficial ou scraping ético
 */

interface PostInstagram {
  id: string;
  caption: string;
  imageUrl: string;
  permalink: string;
  timestamp: string;
}

export class InstagramScraper {
  private baseUrl = 'https://www.instagram.com/graphql/query/';
  
  /**
   * Busca posts de uma hashtag específica
   */
  async buscarPorHashtag(hashtag: string, limite = 50): Promise<PostInstagram[]> {
    try {
      // Em produção, usar API oficial ou serviço como Apify
      // Aqui é um exemplo simplificado
      
      console.log(`Buscando posts com #${hashtag}...`);
      
      // Simulação - em produção, implementar scraping real
      const posts = await this.fetchHashtagPosts(hashtag, limite);
      
      return posts;
    } catch (error) {
      console.error('Erro ao buscar posts do Instagram:', error);
      return [];
    }
  }

  /**
   * Processa posts e extrai eventos
   */
  async processarPosts(posts: PostInstagram[]): Promise<void> {
    console.log(`Processando ${posts.length} posts...`);
    
    for (const post of posts) {
      try {
        // Extrair evento usando IA
        const eventoExtraido = await extrairEventoComIA(
          post.caption,
          post.imageUrl
        );

        if (!eventoExtraido) {
          console.log(`Post ${post.id} não contém evento válido`);
          continue;
        }

        // Verificar duplicatas
        const eventosExistentes = await prisma.evento.findMany({
          where: {
            nome: { contains: eventoExtraido.nome, mode: 'insensitive' },
            dataInicio: {
              gte: new Date(eventoExtraido.dataInicio),
              lte: new Date(
                new Date(eventoExtraido.dataInicio).getTime() + 86400000
              ), // +1 dia
            },
          },
        });

        const ehDuplicado = await detectarEventoDuplicado(
          eventoExtraido,
          eventosExistentes as any
        );

        if (ehDuplicado) {
          console.log(`Evento duplicado: ${eventoExtraido.nome}`);
          continue;
        }

        // Geocoding (em produção, usar Google Maps API)
        const coordenadas = await this.geocodificarEndereco(
          eventoExtraido.localEndereco
        );

        // Determinar zona e se é periferia
        const zona = determinarZonaRecife(
          coordenadas.latitude,
          coordenadas.longitude
        );
        const ehPeriferia = ehAreaPeriferica(eventoExtraido.localBairro);

        // Salvar no banco
        const eventoSalvo = await prisma.evento.create({
          data: {
            nome: eventoExtraido.nome,
            descricao: eventoExtraido.descricao,
            dataInicio: new Date(eventoExtraido.dataInicio),
            dataFim: eventoExtraido.dataFim
              ? new Date(eventoExtraido.dataFim)
              : null,
            localNome: eventoExtraido.localNome,
            localEndereco: eventoExtraido.localEndereco,
            localBairro: eventoExtraido.localBairro,
            localCidade: 'Recife',
            localZona: zona,
            ehPeriferia,
            latitude: coordenadas.latitude,
            longitude: coordenadas.longitude,
            tipo: eventoExtraido.tipo as any,
            preco: eventoExtraido.preco,
            ehGratuito: eventoExtraido.ehGratuito,
            urlOrigem: post.permalink,
            imagemUrl: post.imageUrl,
            fonte: 'INSTAGRAM',
            schemaOrgJson: this.gerarSchemaOrg(eventoExtraido, coordenadas),
          },
        });

        console.log(`✅ Evento salvo: ${eventoSalvo.nome}`);

        // Log de scraping
        await prisma.scrapingLog.create({
          data: {
            fonte: 'INSTAGRAM',
            url: post.permalink,
            status: 'sucesso',
            eventosNovos: 1,
          },
        });
      } catch (error) {
        console.error(`Erro ao processar post ${post.id}:`, error);
        
        await prisma.scrapingLog.create({
          data: {
            fonte: 'INSTAGRAM',
            url: post.permalink,
            status: 'erro',
            eventosNovos: 0,
            mensagemErro: error instanceof Error ? error.message : 'Erro desconhecido',
          },
        });
      }
    }
  }

  /**
   * Geocodifica um endereço (mockado - usar Google Maps API em produção)
   */
  private async geocodificarEndereco(endereco: string): Promise<{
    latitude: number;
    longitude: number;
  }> {
    // Em produção, usar Google Maps Geocoding API
    // Aqui retornamos coordenadas do centro do Recife como fallback
    
    // Simulação de geocoding
    const bairrosConhecidos: Record<string, { lat: number; lng: number }> = {
      'BOA VIAGEM': { lat: -8.1289, lng: -34.8972 },
      'RECIFE ANTIGO': { lat: -8.0631, lng: -34.8711 },
      'BOA VISTA': { lat: -8.0506, lng: -34.8895 },
      'SANTO AMARO': { lat: -8.0486, lng: -34.8833 },
      'ESPINHEIRO': { lat: -8.0403, lng: -34.8903 },
      'CASA FORTE': { lat: -8.0264, lng: -34.9231 },
      'TORRE': { lat: -8.0489, lng: -34.9042 },
    };

    for (const [bairro, coords] of Object.entries(bairrosConhecidos)) {
      if (endereco.toUpperCase().includes(bairro)) {
        return { latitude: coords.lat, longitude: coords.lng };
      }
    }

    // Fallback: centro do Recife
    return { latitude: -8.0476, longitude: -34.877 };
  }

  /**
   * Gera Schema.org/Event
   */
  private gerarSchemaOrg(evento: any, coordenadas: any): any {
    return {
      '@context': 'https://schema.org',
      '@type': 'Event',
      name: evento.nome,
      description: evento.descricao,
      startDate: evento.dataInicio,
      endDate: evento.dataFim,
      location: {
        '@type': 'Place',
        name: evento.localNome,
        address: {
          '@type': 'PostalAddress',
          streetAddress: evento.localEndereco,
          addressLocality: evento.localBairro,
          addressRegion: 'PE',
          addressCountry: 'BR',
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: coordenadas.latitude,
          longitude: coordenadas.longitude,
        },
      },
      offers: {
        '@type': 'Offer',
        price: evento.preco || 0,
        priceCurrency: 'BRL',
        availability: 'https://schema.org/InStock',
        url: evento.urlOrigem,
      },
    };
  }

  /**
   * Mock de busca de posts (em produção, usar API real)
   */
  private async fetchHashtagPosts(
    hashtag: string,
    limite: number
  ): Promise<PostInstagram[]> {
    // Em produção, implementar chamada real à API
    // Exemplo com Apify ou scraping direto
    
    // Por ora, retornar array vazio
    // A implementação real depende de ter acesso à API oficial ou usar serviço de scraping
    
    console.log(`Mock: buscaria ${limite} posts de #${hashtag}`);
    return [];
  }
}

/**
 * Função principal para rodar o scraper
 */
export async function executarScraperInstagram(): Promise<void> {
  const scraper = new InstagramScraper();
  
  const hashtags = [
    'recifecultural',
    'culturanorecife',
    'eventorecife',
    'recifeeventos',
    'agendasrecife',
  ];

  for (const hashtag of hashtags) {
    console.log(`\n🔍 Processando #${hashtag}...`);
    
    const posts = await scraper.buscarPorHashtag(hashtag, 50);
    await scraper.processarPosts(posts);
  }

  console.log('\n✅ Scraping concluído!');
}

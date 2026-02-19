export type TipoEvento =
  | 'SHOW'
  | 'TEATRO'
  | 'EXPOSICAO'
  | 'CINEMA'
  | 'FESTIVAL'
  | 'PALESTRA'
  | 'WORKSHOP'
  | 'DANCA'
  | 'LITERATURA'
  | 'ARTES_VISUAIS'
  | 'MUSICA'
  | 'CULTURA_POPULAR'
  | 'GASTRONOMIA'
  | 'OUTRO';

export type FonteEvento =
  | 'INSTAGRAM'
  | 'FACEBOOK'
  | 'SITE_OFICIAL'
  | 'BLOG'
  | 'WHATSAPP'
  | 'MANUAL'
  | 'API_EXTERNA';

export interface Evento {
  id: string;
  nome: string;
  descricao?: string;
  dataInicio: string;
  dataFim?: string;
  
  localNome: string;
  localEndereco: string;
  localBairro: string;
  localCidade: string;
  localZona?: string;
  ehPeriferia: boolean;
  
  latitude: number;
  longitude: number;
  
  tipo: TipoEvento;
  categoria?: string;
  preco?: number;
  ehGratuito: boolean;
  urlOrigem?: string;
  imagemUrl?: string;
  
  fonte: FonteEvento;
  schemaOrgJson?: any;
  
  visualizacoes: number;
  compartilhamentos: number;
  
  ativo: boolean;
  verificado: boolean;
  
  createdAt: string;
  updatedAt: string;
  
  // Campos adicionais calculados
  distancia?: number;
  score?: number;
}

export interface FiltrosEvento {
  tipo?: TipoEvento;
  bairro?: string;
  ehGratuito?: boolean;
  dataInicio?: string;
  dataFim?: string;
  limit?: number;
  offset?: number;
}

export interface Usuario {
  latitude: number;
  longitude: number;
}

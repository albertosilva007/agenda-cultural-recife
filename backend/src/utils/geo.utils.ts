/**
 * Calcula a distância entre dois pontos geográficos usando a fórmula de Haversine
 * @param lat1 Latitude do ponto 1
 * @param lon1 Longitude do ponto 1
 * @param lat2 Latitude do ponto 2
 * @param lon2 Longitude do ponto 2
 * @returns Distância em quilômetros
 */
export function calcularDistancia(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 6371; // Raio da Terra em km
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distancia = R * c;

  return Math.round(distancia * 100) / 100; // Arredonda para 2 casas decimais
}

/**
 * Converte graus para radianos
 */
function toRad(graus: number): number {
  return (graus * Math.PI) / 180;
}

/**
 * Calcula o score de recomendação de um evento
 * Baseado em: proximidade geográfica, temporal, popularidade e tipo
 */
export function calcularScoreRecomendacao(
  evento: any,
  usuario: { latitude: number; longitude: number }
): number {
  let score = 0;

  // 1. Score de Proximidade Geográfica (peso 40%)
  const distancia = calcularDistancia(
    usuario.latitude,
    usuario.longitude,
    evento.latitude,
    evento.longitude
  );

  // Normalizar distância (0-10km)
  const scoreProximidade = Math.max(0, 10 - distancia) / 10;
  score += scoreProximidade * 0.4;

  // 2. Score Temporal (peso 30%)
  const agora = new Date();
  const dataEvento = new Date(evento.dataInicio);
  const diasAteEvento = Math.floor(
    (dataEvento.getTime() - agora.getTime()) / (1000 * 60 * 60 * 24)
  );

  // Eventos nos próximos 7 dias têm prioridade
  let scoreTemporal = 0;
  if (diasAteEvento >= 0 && diasAteEvento <= 7) {
    scoreTemporal = 1 - diasAteEvento / 7;
  } else if (diasAteEvento > 7 && diasAteEvento <= 30) {
    scoreTemporal = 0.3;
  }
  score += scoreTemporal * 0.3;

  // 3. Score de Popularidade (peso 20%)
  const scorePopularidade = Math.min(
    1,
    (evento.visualizacoes + evento.compartilhamentos) / 100
  );
  score += scorePopularidade * 0.2;

  // 4. Bonus: Evento Gratuito (peso 10%)
  if (evento.ehGratuito) {
    score += 0.1;
  }

  // 5. Bonus: Evento da Periferia (inclusão social)
  if (evento.ehPeriferia) {
    score += 0.05;
  }

  return Math.round(score * 100) / 100; // Retorna score entre 0 e 1
}

/**
 * Determina a zona geográfica de Recife baseada nas coordenadas
 */
export function determinarZonaRecife(
  latitude: number,
  longitude: number
): string {
  // Centro aproximado do Recife
  const centroLat = -8.0476;
  const centroLng = -34.877;

  const deltaLat = latitude - centroLat;
  const deltaLng = longitude - centroLng;

  // Lógica simples de quadrantes
  if (Math.abs(deltaLat) < 0.02 && Math.abs(deltaLng) < 0.02) {
    return 'CENTRO';
  } else if (deltaLat > 0) {
    return 'NORTE';
  } else if (deltaLat < 0 && deltaLng < 0) {
    return 'SUL';
  } else if (deltaLng > 0) {
    return 'OESTE';
  } else {
    return 'LESTE';
  }
}

/**
 * Verifica se uma coordenada está em área considerada periférica
 * (Simplificado - em produção, usar dados geográficos oficiais)
 */
export function ehAreaPeriferica(
  bairro: string
): boolean {
  const bairrosPeriferia = [
    'COHAB',
    'IBURA',
    'JORDÃO',
    'TORRÕES',
    'DOIS UNIDOS',
    'LINHA DO TIRO',
    'MUSTARDINHA',
    'ÁGUA FRIA',
    'ALTO SANTA TEREZINHA',
    'CÓRREGO DO JENIPAPO'
  ];

  return bairrosPeriferia.some(b => 
    bairro.toUpperCase().includes(b)
  );
}

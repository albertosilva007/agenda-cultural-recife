import { describe, it, expect } from '@jest/globals';
import {
  calcularDistancia,
  calcularScoreRecomendacao,
  determinarZonaRecife,
  ehAreaPeriferica,
} from '../utils/geo.utils';

describe('Utilidades Geográficas', () => {
  describe('calcularDistancia', () => {
    it('deve calcular distância entre dois pontos corretamente', () => {
      const marcoZero = { lat: -8.0631, lng: -34.8711 };
      const boaViagem = { lat: -8.1289, lng: -34.8972 };

      const distancia = calcularDistancia(
        marcoZero.lat,
        marcoZero.lng,
        boaViagem.lat,
        boaViagem.lng
      );

      expect(distancia).toBeGreaterThan(7);
      expect(distancia).toBeLessThan(9);
    });
  });
});

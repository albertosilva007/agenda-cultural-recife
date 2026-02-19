import Groq from 'groq-sdk';

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY
});

/**
 * Interface do evento extraído pela IA
 */
interface EventoExtraido {
  nome: string;
  descricao?: string;
  dataInicio: string;
  dataFim?: string;
  localNome: string;
  localEndereco: string;
  localBairro: string;
  tipo: string;
  preco?: number;
  ehGratuito: boolean;
  urlOrigem?: string;
}

/**
 * Extrai informações de evento de um texto usando IA Generativa (Groq)
 * @param textoPost Texto do post/descrição do evento
 * @param imagemUrl URL da imagem (opcional)
 * @returns Dados estruturados do evento
 */
export async function extrairEventoComIA(
  textoPost: string,
  imagemUrl?: string
): Promise<EventoExtraido | null> {
  try {
    const prompt = `
Você é um extrator especializado em eventos culturais de Recife/PE.

Analise o texto abaixo e extraia informações sobre o evento cultural.
Retorne APENAS um JSON válido sem nenhum texto adicional.

IMPORTANTE:
- Se não conseguir identificar um evento claro, retorne null
- Para datas, use formato ISO 8601 (YYYY-MM-DDTHH:mm:ss)
- Para localBairro, identifique o bairro de Recife mencionado
- Para tipo, escolha entre: SHOW, TEATRO, EXPOSICAO, CINEMA, FESTIVAL, PALESTRA, WORKSHOP, DANCA, LITERATURA, ARTES_VISUAIS, MUSICA, CULTURA_POPULAR, GASTRONOMIA, OUTRO

Formato do JSON:
{
  "nome": "Nome do evento",
  "descricao": "Descrição detalhada",
  "dataInicio": "2026-02-15T20:00:00",
  "dataFim": "2026-02-15T23:00:00",
  "localNome": "Nome do local",
  "localEndereco": "Endereço completo",
  "localBairro": "Bairro",
  "tipo": "TIPO_EVENTO",
  "preco": 50.00,
  "ehGratuito": false,
  "urlOrigem": "URL do post original"
}

Texto do evento:
${textoPost}
`;

    const completion = await groq.chat.completions.create({
      messages: [
        {
          role: 'system',
          content: 'Você é um assistente especializado em extrair dados estruturados de eventos culturais. Responda APENAS com JSON válido.'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      model: 'llama-3.3-70b-versatile', // Ou 'mixtral-8x7b-32768'
      temperature: 0.1, // Baixa temperatura para precisão
      max_tokens: 1000,
      response_format: { type: 'json_object' }
    });

    const resposta = completion.choices[0]?.message?.content;
    
    if (!resposta) {
      console.warn('Groq retornou resposta vazia');
      return null;
    }

    const eventoExtraido: EventoExtraido = JSON.parse(resposta);

    // Validação básica
    if (!eventoExtraido.nome || !eventoExtraido.dataInicio) {
      console.warn('Evento extraído incompleto:', eventoExtraido);
      return null;
    }

    return eventoExtraido;

  } catch (error) {
    console.error('Erro ao extrair evento com IA:', error);
    return null;
  }
}

/**
 * Processa múltiplos posts em lote
 * @param posts Array de textos de posts
 * @returns Array de eventos extraídos
 */
export async function extrairEventosEmLote(
  posts: Array<{ texto: string; imagemUrl?: string }>
): Promise<EventoExtraido[]> {
  const eventosExtraidos: EventoExtraido[] = [];

  // Processar em paralelo com limite de concorrência
  const BATCH_SIZE = 5;
  
  for (let i = 0; i < posts.length; i += BATCH_SIZE) {
    const batch = posts.slice(i, i + BATCH_SIZE);
    
    const promises = batch.map(post => 
      extrairEventoComIA(post.texto, post.imagemUrl)
    );

    const resultados = await Promise.all(promises);
    
    // Filtrar nulls
    const eventosValidos = resultados.filter(
      (evento): evento is EventoExtraido => evento !== null
    );

    eventosExtraidos.push(...eventosValidos);
  }

  return eventosExtraidos;
}

/**
 * Enriquece dados do evento com informações adicionais (geocoding, etc)
 */
export async function enriquecerEventoComIA(
  evento: Partial<EventoExtraido>
): Promise<Partial<EventoExtraido>> {
  try {
    // TODO: Implementar geocoding para obter lat/lng do endereço
    // TODO: Validar e corrigir informações inconsistentes
    // TODO: Gerar descrição melhorada se necessário
    
    return evento;
  } catch (error) {
    console.error('Erro ao enriquecer evento:', error);
    return evento;
  }
}

/**
 * Detecta duplicatas de eventos usando IA
 * (Útil para evitar cadastrar o mesmo evento de fontes diferentes)
 */
export async function detectarEventoDuplicado(
  novoEvento: EventoExtraido,
  eventosExistentes: EventoExtraido[]
): Promise<boolean> {
  try {
    // Lógica simples: comparar nome + data + local
    const ehDuplicado = eventosExistentes.some(existente => {
      const mesmoNome = existente.nome.toLowerCase() === novoEvento.nome.toLowerCase();
      const mesmaData = existente.dataInicio === novoEvento.dataInicio;
      const mesmoLocal = existente.localNome.toLowerCase().includes(
        novoEvento.localNome.toLowerCase()
      );

      return mesmoNome && mesmaData && mesmoLocal;
    });

    return ehDuplicado;

  } catch (error) {
    console.error('Erro ao detectar duplicata:', error);
    return false;
  }
}

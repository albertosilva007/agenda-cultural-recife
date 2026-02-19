import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Calendar, MapPin, DollarSign, ArrowLeft, Share2, ExternalLink } from 'lucide-react';
import { Evento } from '../types/evento';
import { eventosAPI } from '../services/api';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

export function EventoDetalhes() {
  const { id } = useParams<{ id: string }>();
  const [evento, setEvento] = useState<Evento | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      carregarEvento(id);
    }
  }, [id]);

  const carregarEvento = async (eventoId: string) => {
    try {
      setLoading(true);
      const eventoCarregado = await eventosAPI.buscarPorId(eventoId);
      setEvento(eventoCarregado);
    } catch (error) {
      console.error('Erro ao carregar evento:', error);
    } finally {
      setLoading(false);
    }
  };

  const compartilhar = async () => {
    if (navigator.share && evento) {
      try {
        await navigator.share({
          title: evento.nome,
          text: evento.descricao || '',
          url: window.location.href,
        });
      } catch (error) {
        console.error('Erro ao compartilhar:', error);
      }
    }
  };

  if (loading) {
    return (
      <div className="text-center py-12">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-recife-primary border-t-transparent"></div>
        <p className="mt-4 text-gray-600">Carregando evento...</p>
      </div>
    );
  }

  if (!evento) {
    return (
      <div className="bg-white rounded-lg shadow-md p-12 text-center">
        <h2 className="text-2xl font-bold text-gray-700 mb-4">Evento não encontrado</h2>
        <Link to="/" className="text-recife-primary hover:underline">
          Voltar para página inicial
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Botão Voltar */}
      <Link
        to="/"
        className="inline-flex items-center text-recife-primary hover:text-recife-dark transition-colors"
      >
        <ArrowLeft className="w-5 h-5 mr-2" />
        Voltar
      </Link>

      {/* Card do Evento */}
      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        {/* Imagem */}
        {evento.imagemUrl && (
          <img
            src={evento.imagemUrl}
            alt={evento.nome}
            className="w-full h-96 object-cover"
          />
        )}

        <div className="p-8">
          {/* Header */}
          <div className="flex items-start justify-between mb-6">
            <div>
              <span className="inline-block px-4 py-2 bg-recife-primary text-white rounded-full mb-4">
                {evento.tipo.replace('_', ' ')}
              </span>
              <h1 className="text-4xl font-bold text-gray-900">{evento.nome}</h1>
            </div>

            <button
              onClick={compartilhar}
              className="p-3 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
              title="Compartilhar"
            >
              <Share2 className="w-6 h-6 text-gray-700" />
            </button>
          </div>

          {/* Descrição */}
          {evento.descricao && (
            <p className="text-lg text-gray-700 mb-8 leading-relaxed">
              {evento.descricao}
            </p>
          )}

          {/* Informações */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {/* Data */}
            <div className="flex items-start space-x-3">
              <Calendar className="w-6 h-6 text-recife-primary flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">Data e Hora</h3>
                <p className="text-gray-600">
                  {format(new Date(evento.dataInicio), "dd 'de' MMMM 'de' yyyy", {
                    locale: ptBR,
                  })}
                </p>
                <p className="text-gray-600">
                  {format(new Date(evento.dataInicio), 'HH:mm', { locale: ptBR })}
                  {evento.dataFim &&
                    ` - ${format(new Date(evento.dataFim), 'HH:mm', { locale: ptBR })}`}
                </p>
              </div>
            </div>

            {/* Local */}
            <div className="flex items-start space-x-3">
              <MapPin className="w-6 h-6 text-recife-primary flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">Local</h3>
                <p className="text-gray-600">{evento.localNome}</p>
                <p className="text-gray-600">{evento.localEndereco}</p>
                <p className="text-gray-600">
                  {evento.localBairro} - {evento.localCidade}
                </p>
              </div>
            </div>

            {/* Preço */}
            <div className="flex items-start space-x-3">
              <DollarSign className="w-6 h-6 text-recife-primary flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">Ingresso</h3>
                {evento.ehGratuito ? (
                  <p className="text-recife-success font-semibold">Entrada Gratuita</p>
                ) : (
                  <p className="text-gray-600">
                    R$ {evento.preco?.toFixed(2) || 'Consultar'}
                  </p>
                )}
              </div>
            </div>

            {/* Link Original */}
            {evento.urlOrigem && (
              <div className="flex items-start space-x-3">
                <ExternalLink className="w-6 h-6 text-recife-primary flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Mais Informações</h3>
                  <a
                    href={evento.urlOrigem}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-recife-primary hover:underline"
                  >
                    Ver post original
                  </a>
                </div>
              </div>
            )}
          </div>

          {/* Badges */}
          <div className="flex flex-wrap gap-3">
            {evento.ehPeriferia && (
              <span className="px-4 py-2 bg-purple-100 text-purple-700 rounded-full">
                🌟 Cultura da Periferia
              </span>
            )}
            {evento.verificado && (
              <span className="px-4 py-2 bg-green-100 text-green-700 rounded-full">
                ✓ Verificado
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

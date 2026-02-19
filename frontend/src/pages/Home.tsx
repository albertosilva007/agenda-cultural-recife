import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, MapPin, DollarSign, Filter } from 'lucide-react';
import { Evento, TipoEvento } from '../types/evento';
import { eventosAPI } from '../services/api';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

export function Home() {
  const [eventos, setEventos] = useState<Evento[]>([]);
  const [loading, setLoading] = useState(true);
  const [filtroTipo, setFiltroTipo] = useState<TipoEvento | ''>('');
  const [filtroGratuito, setFiltroGratuito] = useState<boolean | undefined>(undefined);

  useEffect(() => {
    carregarEventos();
  }, [filtroTipo, filtroGratuito]);

  const carregarEventos = async () => {
    try {
      setLoading(true);
      const filtros: any = {};
      if (filtroTipo) filtros.tipo = filtroTipo;
      if (filtroGratuito !== undefined) filtros.ehGratuito = filtroGratuito;

      const { eventos: eventosCarregados } = await eventosAPI.listar(filtros);
      setEventos(eventosCarregados);
    } catch (error) {
      console.error('Erro ao carregar eventos:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatarData = (data: string) => {
    return format(new Date(data), "dd 'de' MMMM 'às' HH:mm", { locale: ptBR });
  };

  const tiposEvento: TipoEvento[] = [
    'SHOW',
    'TEATRO',
    'EXPOSICAO',
    'CINEMA',
    'FESTIVAL',
    'MUSICA',
    'CULTURA_POPULAR',
  ];

  return (
    <div className="space-y-6">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-recife-primary to-recife-dark text-white rounded-lg p-8 shadow-lg">
        <h1 className="text-4xl font-bold mb-2">Descubra a Cultura do Recife</h1>
        <p className="text-lg text-recife-accent">
          Encontre eventos culturais próximos a você
        </p>
      </div>

      {/* Filtros */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center space-x-2 mb-4">
          <Filter className="w-5 h-5 text-recife-primary" />
          <h2 className="text-xl font-semibold">Filtros</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Filtro por Tipo */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Tipo de Evento
            </label>
            <select
              value={filtroTipo}
              onChange={(e) => setFiltroTipo(e.target.value as TipoEvento)}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-recife-primary focus:border-transparent"
            >
              <option value="">Todos os tipos</option>
              {tiposEvento.map((tipo) => (
                <option key={tipo} value={tipo}>
                  {tipo.replace('_', ' ')}
                </option>
              ))}
            </select>
          </div>

          {/* Filtro Gratuito */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Preço
            </label>
            <select
              value={filtroGratuito === undefined ? '' : filtroGratuito.toString()}
              onChange={(e) => {
                const value = e.target.value;
                setFiltroGratuito(value === '' ? undefined : value === 'true');
              }}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-recife-primary focus:border-transparent"
            >
              <option value="">Todos</option>
              <option value="true">Gratuitos</option>
              <option value="false">Pagos</option>
            </select>
          </div>
        </div>
      </div>

      {/* Lista de Eventos */}
      {loading ? (
        <div className="text-center py-12">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-recife-primary border-t-transparent"></div>
          <p className="mt-4 text-gray-600">Carregando eventos...</p>
        </div>
      ) : eventos.length === 0 ? (
        <div className="bg-white rounded-lg shadow-md p-12 text-center">
          <Calendar className="w-16 h-16 mx-auto text-gray-400 mb-4" />
          <h3 className="text-xl font-semibold text-gray-700 mb-2">
            Nenhum evento encontrado
          </h3>
          <p className="text-gray-500">
            Tente ajustar os filtros ou volte mais tarde
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {eventos.map((evento) => (
            <Link
              key={evento.id}
              to={`/evento/${evento.id}`}
              className="evento-card p-6 animate-fadeIn"
            >
              {/* Imagem do Evento */}
              {evento.imagemUrl && (
                <img
                  src={evento.imagemUrl}
                  alt={evento.nome}
                  className="w-full h-48 object-cover rounded-md mb-4"
                />
              )}

              {/* Tipo e Gratuito */}
              <div className="flex items-center justify-between mb-3">
                <span className="px-3 py-1 bg-recife-primary text-white text-sm rounded-full">
                  {evento.tipo.replace('_', ' ')}
                </span>
                {evento.ehGratuito && (
                  <span className="px-3 py-1 bg-recife-success text-white text-sm rounded-full">
                    Gratuito
                  </span>
                )}
              </div>

              {/* Nome do Evento */}
              <h3 className="text-xl font-bold text-gray-800 mb-2 line-clamp-2">
                {evento.nome}
              </h3>

              {/* Data */}
              <div className="flex items-center text-gray-600 text-sm mb-2">
                <Calendar className="w-4 h-4 mr-2" />
                {formatarData(evento.dataInicio)}
              </div>

              {/* Local */}
              <div className="flex items-center text-gray-600 text-sm mb-2">
                <MapPin className="w-4 h-4 mr-2" />
                {evento.localBairro} - {evento.localNome}
              </div>

              {/* Preço */}
              {!evento.ehGratuito && evento.preco && (
                <div className="flex items-center text-gray-600 text-sm">
                  <DollarSign className="w-4 h-4 mr-2" />
                  R$ {evento.preco.toFixed(2)}
                </div>
              )}

              {/* Badge de Periferia */}
              {evento.ehPeriferia && (
                <div className="mt-3">
                  <span className="px-3 py-1 bg-purple-100 text-purple-700 text-xs rounded-full">
                    🌟 Cultura da Periferia
                  </span>
                </div>
              )}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

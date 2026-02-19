import { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import { LatLngExpression, Icon } from 'leaflet';
import { Link } from 'react-router-dom';
import { Calendar, MapPin, DollarSign, Loader } from 'lucide-react';
import { Evento } from '../types/evento';
import { eventosAPI } from '../services/api';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import 'leaflet/dist/leaflet.css';

// Fix para ícones do Leaflet
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

const defaultIcon = new Icon({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

// Componente para ajustar o mapa aos marcadores
function MapBounds({ eventos }: { eventos: Evento[] }) {
  const map = useMap();

  useEffect(() => {
    if (eventos.length > 0) {
      const bounds = eventos.map(e => [e.latitude, e.longitude] as LatLngExpression);
      map.fitBounds(bounds, { padding: [50, 50] });
    }
  }, [eventos, map]);

  return null;
}

export function Mapa() {
  const [eventos, setEventos] = useState<Evento[]>([]);
  const [loading, setLoading] = useState(true);
  const [filtroTipo, setFiltroTipo] = useState<string>('');
  const [filtroGratuito, setFiltroGratuito] = useState<boolean | undefined>(undefined);

  // Centro do Recife
  const centroRecife: LatLngExpression = [-8.0476, -34.877];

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
      
      // Filtrar apenas eventos com coordenadas válidas
      const eventosComCoordenadas = eventosCarregados.filter(
        e => e.latitude && e.longitude
      );
      
      setEventos(eventosComCoordenadas);
    } catch (error) {
      console.error('Erro ao carregar eventos:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatarData = (data: string) => {
    return format(new Date(data), "dd/MM 'às' HH:mm", { locale: ptBR });
  };

  const getMarkerColor = (tipo: string) => {
    const cores: Record<string, string> = {
      SHOW: '#E63946',
      TEATRO: '#9B59B6',
      EXPOSICAO: '#3498DB',
      CINEMA: '#E67E22',
      FESTIVAL: '#F39C12',
      MUSICA: '#E74C3C',
      CULTURA_POPULAR: '#27AE60',
      GASTRONOMIA: '#D35400',
    };
    return cores[tipo] || '#7F8C8D';
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="bg-gradient-to-r from-recife-primary to-recife-dark text-white rounded-lg p-6 shadow-lg">
        <h1 className="text-3xl font-bold mb-2">Mapa de Eventos</h1>
        <p className="text-recife-accent">
          Visualize todos os eventos culturais do Recife em tempo real
        </p>
      </div>

      {/* Filtros */}
      <div className="bg-white rounded-lg shadow-md p-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Tipo de Evento
            </label>
            <select
              value={filtroTipo}
              onChange={(e) => setFiltroTipo(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-recife-primary focus:border-transparent"
            >
              <option value="">Todos</option>
              <option value="SHOW">Show</option>
              <option value="TEATRO">Teatro</option>
              <option value="EXPOSICAO">Exposição</option>
              <option value="CINEMA">Cinema</option>
              <option value="FESTIVAL">Festival</option>
              <option value="MUSICA">Música</option>
              <option value="CULTURA_POPULAR">Cultura Popular</option>
            </select>
          </div>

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

          <div className="flex items-end">
            <div className="text-sm text-gray-600">
              <strong>{eventos.length}</strong> eventos encontrados
            </div>
          </div>
        </div>
      </div>

      {/* Mapa */}
      <div className="bg-white rounded-lg shadow-lg overflow-hidden" style={{ height: '600px' }}>
        {loading ? (
          <div className="h-full flex items-center justify-center">
            <Loader className="w-12 h-12 text-recife-primary animate-spin" />
            <p className="ml-4 text-gray-600">Carregando mapa...</p>
          </div>
        ) : eventos.length === 0 ? (
          <div className="h-full flex items-center justify-center">
            <div className="text-center">
              <MapPin className="w-16 h-16 mx-auto text-gray-400 mb-4" />
              <h3 className="text-xl font-semibold text-gray-700 mb-2">
                Nenhum evento encontrado
              </h3>
              <p className="text-gray-500">
                Tente ajustar os filtros ou volte mais tarde
              </p>
            </div>
          </div>
        ) : (
          <MapContainer
            center={centroRecife}
            zoom={12}
            style={{ height: '100%', width: '100%' }}
            scrollWheelZoom={true}
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            
            <MapBounds eventos={eventos} />

            {eventos.map((evento) => (
              <Marker
                key={evento.id}
                position={[evento.latitude, evento.longitude]}
                icon={defaultIcon}
              >
                <Popup maxWidth={300}>
                  <div className="p-2">
                    {/* Badge do Tipo */}
                    <div className="mb-2">
                      <span
                        className="px-3 py-1 text-xs rounded-full text-white"
                        style={{ backgroundColor: getMarkerColor(evento.tipo) }}
                      >
                        {evento.tipo.replace('_', ' ')}
                      </span>
                      {evento.ehGratuito && (
                        <span className="ml-2 px-3 py-1 bg-green-500 text-white text-xs rounded-full">
                          Gratuito
                        </span>
                      )}
                    </div>

                    {/* Nome */}
                    <h3 className="font-bold text-lg mb-2">{evento.nome}</h3>

                    {/* Data */}
                    <div className="flex items-center text-gray-600 text-sm mb-1">
                      <Calendar className="w-4 h-4 mr-2" />
                      {formatarData(evento.dataInicio)}
                    </div>

                    {/* Local */}
                    <div className="flex items-center text-gray-600 text-sm mb-1">
                      <MapPin className="w-4 h-4 mr-2" />
                      {evento.localBairro}
                    </div>

                    {/* Preço */}
                    {!evento.ehGratuito && evento.preco && (
                      <div className="flex items-center text-gray-600 text-sm mb-3">
                        <DollarSign className="w-4 h-4 mr-2" />
                        R$ {evento.preco.toFixed(2)}
                      </div>
                    )}

                    {/* Link */}
                    <Link
                      to={`/evento/${evento.id}`}
                      className="block w-full bg-recife-primary text-white text-center py-2 rounded-md hover:bg-recife-dark transition-colors"
                    >
                      Ver Detalhes
                    </Link>
                  </div>
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        )}
      </div>

      {/* Legenda */}
      <div className="bg-white rounded-lg shadow-md p-4">
        <h3 className="font-semibold mb-3">Legenda</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { tipo: 'SHOW', label: 'Show' },
            { tipo: 'TEATRO', label: 'Teatro' },
            { tipo: 'EXPOSICAO', label: 'Exposição' },
            { tipo: 'CINEMA', label: 'Cinema' },
            { tipo: 'FESTIVAL', label: 'Festival' },
            { tipo: 'MUSICA', label: 'Música' },
            { tipo: 'CULTURA_POPULAR', label: 'Cultura Popular' },
            { tipo: 'GASTRONOMIA', label: 'Gastronomia' },
          ].map(({ tipo, label }) => (
            <div key={tipo} className="flex items-center space-x-2">
              <div
                className="w-4 h-4 rounded-full"
                style={{ backgroundColor: getMarkerColor(tipo) }}
              />
              <span className="text-sm text-gray-700">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

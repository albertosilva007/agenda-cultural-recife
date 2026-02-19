import { Outlet, Link } from 'react-router-dom';
import { Calendar, MapPin, Info, Menu, X } from 'lucide-react';
import { useState } from 'react';

export function Layout() {
  const [menuAberto, setMenuAberto] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <header className="bg-gradient-to-r from-recife-primary to-recife-dark text-white shadow-lg">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center space-x-2">
              <Calendar className="w-8 h-8" />
              <div>
                <h1 className="text-2xl font-bold">Agenda Cultural</h1>
                <p className="text-sm text-recife-accent">Recife</p>
              </div>
            </Link>

            <nav className="hidden md:flex items-center space-x-1">
              <Link
                to="/"
                className="flex items-center space-x-2 px-4 py-2 rounded-md hover:bg-white/10 transition-colors"
              >
                <Calendar className="w-5 h-5" />
                <span>Eventos</span>
              </Link>
              <Link
                to="/mapa"
                className="flex items-center space-x-2 px-4 py-2 rounded-md hover:bg-white/10 transition-colors"
              >
                <MapPin className="w-5 h-5" />
                <span>Mapa</span>
              </Link>
              <Link
                to="/sobre"
                className="flex items-center space-x-2 px-4 py-2 rounded-md hover:bg-white/10 transition-colors"
              >
                <Info className="w-5 h-5" />
                <span>Sobre</span>
              </Link>
            </nav>

            <button
              onClick={() => setMenuAberto(!menuAberto)}
              className="md:hidden p-2 hover:bg-white/10 rounded-md"
            >
              {menuAberto ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {menuAberto && (
            <nav className="md:hidden mt-4 space-y-2 pb-2">
              <Link
                to="/"
                onClick={() => setMenuAberto(false)}
                className="flex items-center space-x-2 px-4 py-2 rounded-md hover:bg-white/10"
              >
                <Calendar className="w-5 h-5" />
                <span>Eventos</span>
              </Link>
              <Link
                to="/mapa"
                onClick={() => setMenuAberto(false)}
                className="flex items-center space-x-2 px-4 py-2 rounded-md hover:bg-white/10"
              >
                <MapPin className="w-5 h-5" />
                <span>Mapa</span>
              </Link>
              <Link
                to="/sobre"
                onClick={() => setMenuAberto(false)}
                className="flex items-center space-x-2 px-4 py-2 rounded-md hover:bg-white/10"
              >
                <Info className="w-5 h-5" />
                <span>Sobre</span>
              </Link>
            </nav>
          )}
        </div>
      </header>

      <main className="flex-1 container mx-auto px-4 py-8">
        <Outlet />
      </main>

      <footer className="bg-recife-dark text-white py-6 mt-8">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm">
             2026 Agenda Cultural Recife - Democratizando o acesso à cultura
          </p>
        </div>
      </footer>
    </div>
  );
}

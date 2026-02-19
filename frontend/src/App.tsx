import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { EventoDetalhes } from './pages/EventoDetalhes';
import { Mapa } from './pages/Mapa';
import { Sobre } from './pages/Sobre';
import { Login } from './pages/Login';
import { Register } from './pages/Register';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Rotas com layout */}
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="/evento/:id" element={<EventoDetalhes />} />
          <Route path="/mapa" element={<Mapa />} />
          <Route path="/sobre" element={<Sobre />} />
        </Route>
        
        {/* Rotas sem layout (autenticação) */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

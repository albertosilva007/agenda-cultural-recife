import { Heart, Code, Users, Target } from 'lucide-react';

export function Sobre() {
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Hero */}
      <div className="bg-gradient-to-r from-recife-primary to-recife-dark text-white rounded-lg p-8 shadow-lg">
        <h1 className="text-4xl font-bold mb-4">Sobre o Projeto</h1>
        <p className="text-lg text-recife-accent">
          Democratizando o acesso à cultura através da tecnologia
        </p>
      </div>

      {/* Missão */}
      <div className="bg-white rounded-lg shadow-md p-8">
        <div className="flex items-center space-x-3 mb-4">
          <Target className="w-8 h-8 text-recife-primary" />
          <h2 className="text-2xl font-bold">Nossa Missão</h2>
        </div>
        <p className="text-gray-700 text-lg leading-relaxed">
          Centralizar e democratizar a agenda de eventos culturais da Região Metropolitana
          do Recife, dando visibilidade especial à produção cultural das periferias e
          eventos gratuitos, utilizando Inteligência Artificial e Engenharia de Dados.
        </p>
      </div>

      {/* O Problema */}
      <div className="bg-white rounded-lg shadow-md p-8">
        <h2 className="text-2xl font-bold mb-4">O Problema</h2>
        <p className="text-gray-700 mb-4">
          A informação sobre eventos culturais no Recife está fragmentada e dispersa em:
        </p>
        <ul className="list-disc list-inside space-y-2 text-gray-700">
          <li>Posts no Instagram e Facebook</li>
          <li>Flyers em grupos de WhatsApp</li>
          <li>Blogs e sites institucionais</li>
          <li>Informações boca a boca</li>
        </ul>
        <p className="text-gray-700 mt-4">
          Isso dificulta tanto a descoberta de eventos pelo público quanto a inteligência
          de mercado para produtores culturais.
        </p>
      </div>

      {/* A Solução */}
      <div className="bg-white rounded-lg shadow-md p-8">
        <h2 className="text-2xl font-bold mb-4">Nossa Solução</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex items-start space-x-3">
            <Code className="w-6 h-6 text-recife-primary flex-shrink-0 mt-1" />
            <div>
              <h3 className="font-semibold mb-2">IA Generativa</h3>
              <p className="text-gray-600">
                Extração automatizada de eventos de posts em redes sociais usando
                LLMs (Groq/Llama)
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-3">
            <Users className="w-6 h-6 text-recife-primary flex-shrink-0 mt-1" />
            <div>
              <h3 className="font-semibold mb-2">Inclusão Social</h3>
              <p className="text-gray-600">
                Destaque para eventos da periferia e eventos gratuitos
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-3">
            <Target className="w-6 h-6 text-recife-primary flex-shrink-0 mt-1" />
            <div>
              <h3 className="font-semibold mb-2">Geolocalização</h3>
              <p className="text-gray-600">
                Busca por proximidade usando PostGIS e recomendações personalizadas
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-3">
            <Heart className="w-6 h-6 text-recife-primary flex-shrink-0 mt-1" />
            <div>
              <h3 className="font-semibold mb-2">Código Aberto</h3>
              <p className="text-gray-600">
                Infraestrutura pública digital, dados abertos para toda comunidade
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Stack Tecnológica */}
      <div className="bg-white rounded-lg shadow-md p-8">
        <h2 className="text-2xl font-bold mb-4">Tecnologias</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            'React',
            'Node.js',
            'PostgreSQL',
            'PostGIS',
            'TypeScript',
            'Groq AI',
            'Prisma',
            'Tailwind CSS',
          ].map((tech) => (
            <div
              key={tech}
              className="bg-gray-50 rounded-lg p-3 text-center font-medium text-gray-700"
            >
              {tech}
            </div>
          ))}
        </div>
      </div>

      {/* Desenvolvimento */}
      <div className="bg-white rounded-lg shadow-md p-8">
        <h2 className="text-2xl font-bold mb-4">Desenvolvimento</h2>
        <p className="text-gray-700 mb-4">
          Este projeto foi desenvolvido como TCC (Trabalho de Conclusão de Curso) em
          parceria entre:
        </p>
        <ul className="space-y-2 text-gray-700">
          <li>• Universidade de Pernambuco (UPE)</li>
          <li>• SENAI Pernambuco</li>
          <li>• Porto Digital</li>
        </ul>
        <p className="text-gray-700 mt-4">
          Alinhado às metas do Plano Nacional de Cultura e focado em soberania digital.
        </p>
      </div>
    </div>
  );
}

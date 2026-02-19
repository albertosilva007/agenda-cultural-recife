import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function seed() {
  console.log('🌱 Iniciando seed do banco de dados...');

  // Limpar dados existentes (cuidado em produção!)
  if (process.env.NODE_ENV !== 'production') {
    await prisma.evento.deleteMany();
    await prisma.user.deleteMany();
    console.log('✅ Dados antigos removidos');
  }

  // Criar eventos de exemplo
  const eventos = [
    {
      nome: 'Carnaval Multicultural no Marco Zero',
      descricao: 'Grande celebração do Carnaval com apresentações de blocos tradicionais, orquestras de frevo e muito mais!',
      dataInicio: new Date('2026-02-14T14:00:00Z'),
      dataFim: new Date('2026-02-14T22:00:00Z'),
      localNome: 'Marco Zero',
      localEndereco: 'Praça Rio Branco - Recife Antigo',
      localBairro: 'Recife Antigo',
      localCidade: 'Recife',
      localZona: 'CENTRO',
      ehPeriferia: false,
      latitude: -8.0631,
      longitude: -34.8711,
      tipo: 'CULTURA_POPULAR',
      ehGratuito: true,
      fonte: 'MANUAL',
      verificado: true,
    },
    {
      nome: 'Exposição: Arte Contemporânea Pernambucana',
      descricao: 'Mostra de artistas locais com obras que dialogam entre tradição e modernidade.',
      dataInicio: new Date('2026-02-20T10:00:00Z'),
      dataFim: new Date('2026-03-20T18:00:00Z'),
      localNome: 'Museu de Arte Moderna Aloísio Magalhães (MAMAM)',
      localEndereco: 'Rua da Aurora, 265 - Boa Vista',
      localBairro: 'Boa Vista',
      localCidade: 'Recife',
      localZona: 'CENTRO',
      ehPeriferia: false,
      latitude: -8.0506,
      longitude: -34.8895,
      tipo: 'EXPOSICAO',
      ehGratuito: true,
      fonte: 'SITE_OFICIAL',
      verificado: true,
    },
    {
      nome: 'Show de Rap Nacional - Periferia Unida',
      descricao: 'Evento com os melhores MCs da cena local. Venha prestigiar a cultura hip-hop do Recife!',
      dataInicio: new Date('2026-02-22T19:00:00Z'),
      dataFim: new Date('2026-02-22T23:30:00Z'),
      localNome: 'Centro Cultural',
      localEndereco: 'Rua Principal, 123 - Ibura',
      localBairro: 'Ibura',
      localCidade: 'Recife',
      localZona: 'SUL',
      ehPeriferia: true,
      latitude: -8.1178,
      longitude: -34.9453,
      tipo: 'SHOW',
      preco: 15.00,
      ehGratuito: false,
      fonte: 'INSTAGRAM',
      verificado: false,
    },
    {
      nome: 'Espetáculo: O Auto da Compadecida',
      descricao: 'Clássico da literatura brasileira adaptado para os palcos com elenco pernambucano.',
      dataInicio: new Date('2026-02-25T20:00:00Z'),
      dataFim: new Date('2026-02-25T22:00:00Z'),
      localNome: 'Teatro de Santa Isabel',
      localEndereco: 'Praça da República - Santo Antônio',
      localBairro: 'Santo Antônio',
      localCidade: 'Recife',
      localZona: 'CENTRO',
      ehPeriferia: false,
      latitude: -8.0604,
      longitude: -34.8768,
      tipo: 'TEATRO',
      preco: 40.00,
      ehGratuito: false,
      fonte: 'SITE_OFICIAL',
      verificado: true,
    },
    {
      nome: 'Festival Gastronômico da Periferia',
      descricao: 'Sabores autênticos das comunidades do Recife. Food trucks, música ao vivo e cultura!',
      dataInicio: new Date('2026-03-01T16:00:00Z'),
      dataFim: new Date('2026-03-01T22:00:00Z'),
      localNome: 'Praça da Comunidade',
      localEndereco: 'Jordão - Zona Norte',
      localBairro: 'Jordão',
      localCidade: 'Recife',
      localZona: 'NORTE',
      ehPeriferia: true,
      latitude: -8.0142,
      longitude: -34.9156,
      tipo: 'GASTRONOMIA',
      preco: 10.00,
      ehGratuito: false,
      fonte: 'FACEBOOK',
      verificado: false,
    },
    {
      nome: 'Cinema ao Ar Livre - Clássicos Brasileiros',
      descricao: 'Sessão gratuita com projeção de filmes brasileiros clássicos. Traga sua cadeira!',
      dataInicio: new Date('2026-03-05T19:00:00Z'),
      localNome: 'Parque da Jaqueira',
      localEndereco: 'Rua do Futuro - Graças',
      localBairro: 'Graças',
      localCidade: 'Recife',
      localZona: 'NORTE',
      ehPeriferia: false,
      latitude: -8.0399,
      longitude: -34.9042,
      tipo: 'CINEMA',
      ehGratuito: true,
      fonte: 'BLOG',
      verificado: true,
    },
    {
      nome: 'Festival de Música Eletrônica - Recife Beats',
      descricao: 'DJs nacionais e internacionais em noite de música eletrônica à beira-mar.',
      dataInicio: new Date('2026-03-10T22:00:00Z'),
      dataFim: new Date('2026-03-11T06:00:00Z'),
      localNome: 'Beach Club Boa Viagem',
      localEndereco: 'Av. Boa Viagem, 5000',
      localBairro: 'Boa Viagem',
      localCidade: 'Recife',
      localZona: 'SUL',
      ehPeriferia: false,
      latitude: -8.1289,
      longitude: -34.8972,
      tipo: 'FESTIVAL',
      preco: 80.00,
      ehGratuito: false,
      fonte: 'SITE_OFICIAL',
      verificado: true,
    },
    {
      nome: 'Oficina de Maracatu para Iniciantes',
      descricao: 'Aprenda os passos e ritmos do maracatu com mestres da tradição pernambucana.',
      dataInicio: new Date('2026-03-15T14:00:00Z'),
      dataFim: new Date('2026-03-15T17:00:00Z'),
      localNome: 'Casa da Cultura',
      localEndereco: 'Rua Floriano Peixoto - Santo Antônio',
      localBairro: 'Santo Antônio',
      localCidade: 'Recife',
      localZona: 'CENTRO',
      ehPeriferia: false,
      latitude: -8.0620,
      longitude: -34.8763,
      tipo: 'WORKSHOP',
      preco: 25.00,
      ehGratuito: false,
      fonte: 'WHATSAPP',
      verificado: false,
    },
  ];

  for (const evento of eventos) {
    await prisma.evento.create({ data: evento });
    console.log(`✅ Evento criado: ${evento.nome}`);
  }

  // Criar usuário de teste
  const bcrypt = await import('bcrypt');
  const senhaHash = await bcrypt.hash('123456', 10);

  await prisma.user.create({
    data: {
      nome: 'Usuário Teste',
      email: 'teste@agendacultural.com',
      password: senhaHash,
    },
  });

  console.log('✅ Usuário teste criado (email: teste@agendacultural.com, senha: 123456)');

  console.log('\n🎉 Seed concluído com sucesso!');
  console.log(`📊 Total de eventos: ${eventos.length}`);
}

seed()
  .catch((error) => {
    console.error('❌ Erro ao executar seed:', error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

export const github = 'https://github.com/PietroNozella';

export const projects = [
  {
    id: 'sigee',
    name: 'SIGEE',
    description: 'Reservas e controle de equipamentos escolares.',
    stack: ['Django', 'PostgreSQL'],
    repo: 'SIGEE',
    action: 'Ver teste',
    url: github + '/SIGEE/blob/416306c79f18a717572d01d2d93081b08885dc04/reservas/test_concorrencia.py#L69-L135',
    question: 'E se dois professores reservarem o mesmo equipamento ao mesmo tempo?',
    answer: 'Desenvolvi o SIGEE em dupla. Escrevi um teste que simula dois pedidos para o mesmo horário e verifica se apenas um é aceito. Também implementei o encerramento de reservas em situações de emergência.',
    image: 'sigee-apresentacao.png',
    caption: 'SIGEE · Controle de equipamentos, reservas e uso em sala de aula',
  },
  {
    id: 'afero',
    name: 'Afero',
    description: 'Monitoramento diário de licitações e identificação de buscas incompletas.',
    stack: ['Next.js', 'Supabase'],
    repo: 'auto-licita',
    action: 'Ver código',
    url: github + '/auto-licita/blob/233e345bc1d697fb4d5abf1f0177da70db044a15/src/app/api/cron/verificar/route.ts#L45-L84',
    question: 'A busca não encontrou nada ou a consulta falhou?',
    answer: 'O Afero consulta o Portal Nacional de Contratações Públicas e distingue uma busca sem resultados de uma consulta parcial ou interrompida. Assim, quem acompanha um edital sabe quando repetir a busca. Cada monitoramento também evita salvar a mesma publicação duas vezes.',
    image: 'automacao-licitacao.png',
    caption: 'Afero · Busca de licitações por palavra-chave e período',
  },
  {
    id: 'moon',
    name: 'This Moon',
    description: 'Revisão de frases em inglês com intervalos ajustados à dificuldade.',
    stack: ['TypeScript', 'OpenAI SDK'],
    repo: 'this-moon',
    action: 'Abrir app',
    url: 'https://this-moon.vercel.app',
    question: 'Quando uma frase deve voltar para revisão?',
    answer: 'Cada pessoa salva frases que encontra no dia a dia. A IA sugere traduções e exemplos de uso. A avaliação de dificuldade define o próximo intervalo de revisão, para que as frases mais difíceis voltem antes.',
    image: 'moon.jpg',
    caption: 'This Moon · Acesso à prática diária de inglês',
  },
] as const;

export const otherProjects = [
  ['ENEM Treino', 'Extração e validação de questões com Python', 'apostila-enem'],
  ['ThinDesk', 'Edição simultânea de chamados em Spring Boot', 'thindesk-chamados'],
  ['FallSense', 'Detecção de quedas com sensores, Flutter e FastAPI', 'pulseira-sensorial-iot-tcc'],
];

export const interfaces = [
  ['Meu Treino', 'meu-treino', 'Organização e registro de treinos'],
  ['Cães · Guia de Raças', 'guia-de-racas', 'Guia ilustrado com filtros por porte'],
  ['SP Security', 'spsecurity-hero', 'Segurança patrimonial'],
  ['Liv Passeios', 'liv-passeios', 'Serviço de passeios para cães'],
  ['SIGEE', 'sigee-apresentacao', 'Gestão de equipamentos escolares'],
  ['ENEM Treino', 'enem-treino', 'Questões por matéria e simulados'],
  ['Altivuz', 'altivuz-lp', 'Apresentação institucional'],
  ['Souza Clima', 'lp-souzaclima', 'Climatização'],
  ['Dashboard financeiro', 'dashboard-financeiro', 'Visão geral das finanças'],
] as const;

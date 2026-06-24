import { Job, BlogPost } from '../types';

export const INITIAL_JOBS: Job[] = [
  {
    id: 'job-1',
    title: 'Desenvolvedor React Senior',
    company: 'TechSolutions Cloud',
    city: 'São Paulo',
    state: 'SP',
    salary: 'R$ 12.500,00',
    contractType: 'CLT',
    description: 'Estamos em busca de um Desenvolvedor Front-end React Senior para integrar nosso time de engenharia. Você atuará na arquitetura de novos produtos digitais de alta performance e escalabilidade, garantindo uma experiência de usuário excepcional e um código limpo e modular.',
    requirements: [
      'Experiência sólida (5+ anos) com React, TypeScript e Tailwind CSS.',
      'Conhecimento profundo de gerenciadores de estado (Zustand, Redux) e Next.js.',
      'Experiência em otimização de performance web, Core Web Vitals e SEO.',
      'Habilidade em testes unitários e de integração (Jest, React Testing Library).',
      'Inglês técnico avançado para leitura e escrita.'
    ],
    benefits: [
      'Vale Refeição / Alimentação de R$ 950,00/mês',
      'Plano de Saúde e Odontológico Bradesco Premium (100% custeado)',
      'Participação nos Lucros e Resultados (PLR) semestral',
      'Auxílio Home Office de R$ 250,00/mês',
      'Horário Flexível e Day Off no aniversário'
    ],
    workHours: 'Segunda a Sexta, das 9h às 18h (Formato Híbrido, 2 dias no escritório na Av. Paulista)',
    createdAt: '2026-06-20',
    endDate: '2026-07-20',
    applicationFee: 14.90,
    views: 342
  },
  {
    id: 'job-2',
    title: 'Analista Financeiro Pleno',
    company: 'Prime Agro Negócios',
    city: 'Goiânia',
    state: 'GO',
    salary: 'R$ 5.800,00',
    contractType: 'CLT',
    description: 'Buscamos um profissional estruturado para atuar em contas a pagar/receber, planejamento de fluxo de caixa e relatórios gerenciais de desempenho financeiro. O candidato participará diretamente de rodadas de análise tributária e suporte às auditorias anuais.',
    requirements: [
      'Ensino Superior completo em Administração, Ciências Contábeis ou Economia.',
      'Domínio avançado do Excel (fórmulas, tabelas dinâmicas, VBA será diferencial).',
      'Experiência mínima de 3 anos em rotinas corporativas de tesouraria ou controladoria.',
      'Conhecimento em sistemas ERP de grande porte (SAP, Totvs ou Protheus).'
    ],
    benefits: [
      'Vale Alimentação de R$ 600,00/mês',
      'Vale Transporte ou Auxílio Combustível',
      'Plano de Saúde Unimed Coparticipativo',
      'Previdência Privada corporativa'
    ],
    workHours: 'Segunda a Sexta, das 8h às 18h (Presencial)',
    createdAt: '2026-06-22',
    endDate: '2026-07-25',
    applicationFee: 9.90,
    views: 189
  },
  {
    id: 'job-3',
    title: 'Estágio em Design de Interface (UI/UX)',
    company: 'Pixel Estúdio Digital',
    city: 'Rio de Janeiro',
    state: 'RJ',
    salary: 'R$ 1.600,00',
    contractType: 'Estágio',
    description: 'Procuramos um talento criativo apaixonado por interfaces refinadas, tipografia e design system. Você atuará no desenvolvimento de protótipos de alta fidelidade para aplicativos móveis e sites responsivos, colaborando diretamente com o time de design e produto.',
    requirements: [
      'Estudante ativo de Design Gráfico, Desenho Industrial, Mídia Digital ou áreas correlatas.',
      'Conhecimento sólido de Figma (variáveis, auto-layout e componentes interativos).',
      'Portfólio com projetos acadêmicos ou autorais em UI/UX.',
      'Vontade de aprender e perfil proativo.'
    ],
    benefits: [
      'Vale Refeição de R$ 450,00/mês',
      'Vale Transporte integral',
      'Seguro de Vida coletivo',
      'Acesso livre a plataformas de cursos (Alura, Domestika)'
    ],
    workHours: 'Segunda a Sexta, das 10h às 16h (100% Remoto)',
    createdAt: '2026-06-23',
    endDate: '2026-07-15',
    applicationFee: 4.90,
    views: 95
  },
  {
    id: 'job-4',
    title: 'Gerente de Tráfego Pago & Performance',
    company: 'Inova Marketing Hub',
    city: 'Belo Horizonte',
    state: 'MG',
    salary: 'R$ 8.000,00',
    contractType: 'PJ',
    description: 'Oportunidade para profissionais focados em resultados, análise de dados e otimização de conversão. Sua principal missão será planejar, executar e monitorar campanhas de tráfego pago de alto orçamento em plataformas como Meta Ads, Google Ads e TikTok Ads.',
    requirements: [
      'Experiência robusta em gerenciamento de campanhas com foco em ROAS elevado (E-commerce e Infoprodutos).',
      'Domínio avançado de Google Analytics 4, Tag Manager e Looker Studio para relatórios.',
      'Habilidade analítica em testes A/B de criativos e landing pages.',
      'Certificação ativa em Google Ads e Meta Blueprint.'
    ],
    benefits: [
      'Bônus trimestral baseado no atingimento de metas de ROAS corporativo',
      'Recesso anual remunerado de 15 dias',
      'Verba para mentoria e cursos de R$ 1.500/ano'
    ],
    workHours: 'Segunda a Sexta, horário comercial flexível (100% Remoto)',
    createdAt: '2026-06-18',
    endDate: '2026-07-28',
    applicationFee: 12.90,
    views: 280
  },
  {
    id: 'job-5',
    title: 'Consultor de Vendas B2B Corporativo',
    company: 'Conecta Telecom',
    city: 'Curitiba',
    state: 'PR',
    salary: 'R$ 3.500,00 + Comissões',
    contractType: 'CLT',
    description: 'Buscamos consultores de vendas com perfil consultivo para prospecção ativa e venda de soluções de telecomunicações e nuvem para empresas de médio e grande porte. Você será responsável por elaborar propostas comerciais, conduzir reuniões com diretores de TI e fechar novos negócios.',
    requirements: [
      'Experiência prévia em vendas consultivas do setor de tecnologia, SaaS ou telecom.',
      'Excelente comunicação verbal, técnicas de negociação avançadas e facilidade com CRM (Pipedrive/Salesforce).',
      'Habilidade em prospecção fria de leads corporativos (Cold Calling/Cold Mailing).'
    ],
    benefits: [
      'Comissão agressiva média de R$ 2.500,00 a R$ 6.000,00 adicionais por mês',
      'Vale Alimentação/Refeição Alelo de R$ 800,00',
      'Plano de Saúde Amil e Gympass para atividades físicas',
      'Carro corporativo e celular fornecidos pela empresa'
    ],
    workHours: 'Segunda a Sexta, das 8h às 17h30 (Presencial)',
    createdAt: '2026-06-21',
    endDate: '2026-07-30',
    applicationFee: 7.90,
    views: 145
  }
];

export const INITIAL_BLOG: BlogPost[] = [
  {
    id: 'post-1',
    title: '5 Estratégias Fundamentais para se Destacar em Entrevistas Online',
    image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&q=80&w=800',
    category: 'Notícias',
    date: '2026-06-22',
    content: `Com o avanço do trabalho híbrido e remoto, o processo seletivo online tornou-se o padrão da maioria das empresas. No entanto, muitos candidatos qualificados ainda cometem erros simples de postura, conexão e preparação que comprometem suas chances.

Abaixo, listamos 5 dicas essenciais que você deve seguir para conquistar o recrutador por trás das telas:

1. **Prepare o Ambiente Físico e Tecnológico**: Certifique-se de que sua iluminação seja frontal (nunca de costas para uma janela) e que a câmera esteja no nível dos seus olhos. Teste o áudio, use fones com microfone antirruído e garanta que ninguém o interrompa durante a chamada.
2. **Conexão e Backup**: Reinicie o roteador uma hora antes da entrevista. Mantenha os dados móveis do celular prontos para ancorar a internet caso haja quedas de energia ou oscilações.
3. **Comunicação Não-Verbal**: Olhe para a lente da câmera, não para a sua própria imagem na tela. Isso transmite contato visual legítimo ao recrutador. Sorria de forma espontânea e fale com tom firme e calmo.
4. **Domine seu Currículo**: Esteja pronto para explicar suas realizações usando o método STAR (Situação, Tarefa, Ação e Resultado). Dê exemplos claros de problemas que você resolveu em cargos passados.
5. **Estude a Empresa Profundamente**: Vá além do site institucional. Procure notícias recentes sobre a organização no LinkedIn, descubra o principal concorrente e demonstre como as suas competências podem resolver gargalos atuais da empresa.`
  },
  {
    id: 'post-2',
    title: 'Concurso Nacional Unificado: Tudo que você precisa saber sobre as inscrições',
    image: 'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&q=80&w=800',
    category: 'Concursos',
    date: '2026-06-20',
    content: `Foi publicado o cronograma de vagas e conteúdos programáticos das novas edições integradas de concursos federais e estaduais para este semestre. Com remunerações iniciais de até R$ 21.000,00, a prova unificada promete mobilizar milhões de concurseiros pelo país.

Neste artigo, detalhamos como funcionam as inscrições, isenções de taxa de inscrição e a divisão de blocos temáticos:

- **Blocos Temáticos**: Os candidatos devem escolher apenas um bloco temático no momento da inscrição (por exemplo, Tecnologia, Administração ou Meio Ambiente). É possível concorrer a múltiplos cargos dentro do mesmo bloco.
- **Inscrição**: O processo será 100% eletrônico e a taxa poderá ser paga por PIX de forma instantânea para agilização do deferimento.
- **Preparação**: Especialistas sugerem focar em disciplinas básicas transversais, como Direito Administrativo, Língua Portuguesa e Raciocínio Lógico, que somam mais de 45% do peso total da nota final.`
  },
  {
    id: 'post-3',
    title: 'O Guia Completo do Estágio Perfeito: Do primeiro currículo à efetivação',
    image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=800',
    category: 'Estágio',
    date: '2026-06-19',
    content: `Ingressar no mercado corporativo sem experiência prévia é um dos maiores desafios para estudantes do ensino superior ou técnico. O estágio é a porta de entrada ideal, mas o que separa um estagiário comum de um que é efetivado antes do fim do contrato?

Compilamos as melhores dicas de supervisores de recursos humanos das principais startups do país para ajudá-lo a crescer:

1. **Demonstre Curiosidade Genuína**: Não se limite a fazer apenas o que lhe foi pedido. Pergunte aos seus colegas como funciona o fluxo completo da área e qual o impacto do seu trabalho.
2. **Organização Extrema**: Crie planilhas ou use ferramentas como Trello para acompanhar suas tarefas acadêmicas e corporativas. Cumprir prazos no estágio constrói excelente reputação corporativa.
3. **Peça Feedback Proativamente**: A cada dois meses, convide seu gestor para um café rápido de 15 minutos e pergunte em quais pontos você pode evoluir. Essa iniciativa demonstra maturidade profissional rara.
4. **Trabalhe em Equipe**: Ajude outros setores quando seu tempo estiver livre. Construir relacionamentos com pessoas de fora da sua equipe aumenta exponencialmente a probabilidade de recomendação quando vagas de contratação CLT surgirem.`
  }
];

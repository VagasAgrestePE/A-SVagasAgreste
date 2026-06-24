// Synchronous fallback script for VagasPIX
// Ensures all page elements render immediately using LocalStorage before firebase/modules load

(function() {
  // --- INITIAL DATA SEEDING ---
  const INITIAL_JOBS = [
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
      views: 342,
      isFeatured: true,
      isPinned: true,
      image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=600',
      vacanciesCount: 2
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
      views: 189,
      isFeatured: true,
      isPinned: false,
      image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=600',
      vacanciesCount: 1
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
        'Bolsa-auxílio competitiva com possibilidade de efetivação rápida'
      ],
      workHours: 'Segunda a Sexta, 6h diárias flexíveis (Híbrido, Barra da Tijuca)',
      createdAt: '2026-06-15',
      endDate: '2026-07-15',
      applicationFee: 4.90,
      views: 95,
      isFeatured: false,
      isPinned: false,
      image: 'https://images.unsplash.com/photo-1561070791-26c113006238?auto=format&fit=crop&q=80&w=600',
      vacanciesCount: 3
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
      views: 280,
      isFeatured: true,
      isPinned: false,
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=600',
      vacanciesCount: 1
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
      views: 145,
      isFeatured: false,
      isPinned: false,
      image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=80&w=600',
      vacanciesCount: 4
    }
  ];

  const INITIAL_BLOG = [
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

  const DEFAULT_CONFIG = {
    portalName: 'VagasPIX',
    portalSlogan: 'A maior e mais segura plataforma de intermediação de vagas.',
    portalDescription: 'Plataforma líder em recrutamento transparente e contratação ágil com PIX garantido.',
    logoIcon: 'briefcase',
    logoText: 'Vagas<span class="text-emerald-500">PIX</span>',
    logoImg: '',
    faviconImg: '',
    primaryColor: '#059669', // Emerald 600
    accentColor: '#10b981', // Emerald 500
    btnColor: '#10b981', // Button color
    titleColor: '#ffffff', // Titles color
    linkColor: '#10b981', // Links color
    footerBgColor: '#0c0c0c', // Footer background
    adminUsername: 'admin', // Customizable administrator username
    adminPassword: 'admin',  // Default secure password
    bannerTitle: 'Seu próximo emprego está a um <span class="text-emerald-400 bg-[#121212]/80 px-3 py-1 rounded border border-emerald-500/20 shadow-lg font-mono">PIX</span> de distância',
    bannerSubtitle: 'A maior e mais segura plataforma de recrutamento e divulgação com intermediação garantida via PIX.',
    bannerBg: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=1600',
    homepageText: 'Simplificamos a conexão entre candidatos e empresas qualificadas em todo o país.',
    welcomeMessage: 'Seja bem-vindo ao portal oficial VagasPIX!',
    slides: [
      {
        id: 'slide-1',
        title: 'Recrutamento Inteligente e Conexão Imediata',
        subtitle: 'Milhares de profissionais qualificados aguardam a oportunidade de impulsionar os resultados da sua corporação nacional.',
        image: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&q=80&w=1600',
        ctaText: 'Ver Candidatos',
        ctaLink: 'vagas.html'
      },
      {
        id: 'slide-2',
        title: 'Consiga um Estágio ou Vaga Remota',
        subtitle: 'Seja avaliado pelas maiores marcas de tecnologia, engenharia e controladoria com acompanhamento do processo em tempo real.',
        image: 'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&q=80&w=1600',
        ctaText: 'Buscar Vagas',
        ctaLink: 'vagas.html'
      }
    ],
    // POPUPS & AVISOS
    popupEnabled: false,
    popupTitle: 'Inscrições em Lote Disponíveis',
    popupDescription: 'Aproveite a facilidade do Pix para homologar seu perfil em até 5 vagas simultaneamente com 40% de desconto.',
    popupBtnColor: '#10b981',
    popupBtnLink: 'vagas.html',
    popupBtnText: 'Inscreva-se Agora',
    popupImage: 'https://images.unsplash.com/photo-1553729459-beb747028b42?auto=format&fit=crop&q=80&w=600',
    
    // NOTIFICAÇÕES PUSH SIMULADAS
    pushEnabled: false,
    pushDefaultTitle: 'Oportunidade Recente!',
    pushDefaultMessage: 'Uma vaga compatível com seu perfil acabou de ser anunciada. Candidate-se agora!',
    pushIcon: 'https://cdn-icons-png.flaticon.com/512/3135/3135715.png',
    pushImage: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=600',
    pushSubscribersCount: 142,
    pushSentCount: 8,
    pushHistory: [
      { id: 'h1', title: 'Novas vagas de tecnologia', message: 'Temos vagas para Desenvolvedor React e Back-end. Candidate-se já!', date: '2026-06-21 14:32' },
      { id: 'h2', title: 'Inscrições em destaque', message: 'Aumente suas chances de contratação homologando sua vaga via Pix.', date: '2026-06-19 10:15' }
    ],
    notices: [],
    
    // CONFIGURAÇÃO DE PAGAMENTO EXTERNO / PÁGINA DE PAGAMENTO
    paymentIntegrationEnabled: false,
    paymentUrl: 'https://checkout.vagaspixtributaria.com.br/pay',
    paymentOpenInModal: true,
    paymentOpenInNewTab: false,
    paymentWidth: '650px',
    paymentHeight: '550px',
    paymentModalBgColor: '#121212',
    paymentWindowTitle: 'Portal de Pagamento Seguro',
    paymentOrientationText: 'Para homologar sua candidatura, realize o pagamento da taxa de processamento na página parceira segura.',
    
    // PERSONALIZAÇÃO
    paymentTextBefore: 'Estamos preparando o seu ambiente de pagamento altamente seguro. Por favor, aguarde alguns segundos.',
    paymentTextAfter: 'Seu pagamento foi iniciado! Após concluir a transação, você será redirecionado de volta para o acompanhamento da vaga.',
    paymentWarningMessage: '⚠️ Atenção: Não feche a janela até confirmar o envio do currículo no nosso sistema.',
    paymentBtnContinueText: 'Prosseguir para Pagamento',
    paymentBtnCancelText: 'Cancelar Processo',
    paymentModalMargins: 'Auto',

    // CONFIGURAÇÕES AVANÇADAS (PAGAMENTO EXTERNO)
    paymentExtMainUrl: 'https://checkout.vagaspixtributaria.com.br/pay',
    paymentExtReturnUrl: 'https://vagaspixtributaria.com.br/sucesso.html',
    paymentExtCancelUrl: 'https://vagaspixtributaria.com.br/cancelado.html',
    paymentExtTimeout: 30,
    paymentExtName: 'Gateway Integrado VagasPix',
    paymentExtStatus: 'active'
  };

  // --- LOCAL STORAGE HELPERS ---
  function getSystemConfig() {
    const saved = localStorage.getItem('vagas_system_config');
    if (!saved) {
      localStorage.setItem('vagas_system_config', JSON.stringify(DEFAULT_CONFIG));
      return DEFAULT_CONFIG;
    }
    const config = JSON.parse(saved);
    return { ...DEFAULT_CONFIG, ...config };
  }

  function saveSystemConfig(config) {
    localStorage.setItem('vagas_system_config', JSON.stringify(config));
    applySystemColors(config);
  }

  function getJobs() {
    const saved = localStorage.getItem('vagas_db_jobs');
    if (!saved) {
      localStorage.setItem('vagas_db_jobs', JSON.stringify(INITIAL_JOBS));
      return INITIAL_JOBS;
    }
    return JSON.parse(saved);
  }

  function saveJobs(jobs) {
    localStorage.setItem('vagas_db_jobs', JSON.stringify(jobs));
  }

  function getPosts() {
    const saved = localStorage.getItem('vagas_db_posts');
    if (!saved) {
      localStorage.setItem('vagas_db_posts', JSON.stringify(INITIAL_BLOG));
      return INITIAL_BLOG;
    }
    return JSON.parse(saved);
  }

  function savePosts(posts) {
    localStorage.setItem('vagas_db_posts', JSON.stringify(posts));
  }

  function getApplications() {
    const saved = localStorage.getItem('vagas_db_applications');
    if (!saved) {
      localStorage.setItem('vagas_db_applications', JSON.stringify([]));
      return [];
    }
    return JSON.parse(saved);
  }

  function saveApplications(apps) {
    localStorage.setItem('vagas_db_applications', JSON.stringify(apps));
  }

  function getFavorites() {
    const saved = localStorage.getItem('vagas_db_favorites');
    if (!saved) {
      localStorage.setItem('vagas_db_favorites', JSON.stringify([]));
      return [];
    }
    return JSON.parse(saved);
  }

  function saveFavorites(favs) {
    localStorage.setItem('vagas_db_favorites', JSON.stringify(favs));
  }

  function toggleFavorite(id) {
    const favs = getFavorites();
    const index = favs.indexOf(id);
    let isAdded = false;
    if (index > -1) {
      favs.splice(index, 1);
    } else {
      favs.push(id);
      isAdded = true;
    }
    saveFavorites(favs);
    if (typeof window.updateNavbarFavoritesBadge === 'function') {
      window.updateNavbarFavoritesBadge();
    }
    return isAdded;
  }

  function getStats() {
    const saved = localStorage.getItem('vagas_db_stats');
    if (!saved) {
      const jobsCount = getJobs().length;
      const defaultStats = {
        totalJobs: jobsCount + 15,
        totalCompanies: 13,
        totalCandidates: 3420
      };
      localStorage.setItem('vagas_db_stats', JSON.stringify(defaultStats));
      return defaultStats;
    }
    return JSON.parse(saved);
  }

  function saveStats(stats) {
    localStorage.setItem('vagas_db_stats', JSON.stringify(stats));
  }

  function showToast(message, type = 'success') {
    let container = document.getElementById('toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toast-container';
      container.className = 'fixed bottom-5 right-5 z-[9999] space-y-2';
      document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = `flex items-center space-x-2 px-4 py-3 rounded shadow-lg text-white text-xs font-semibold animate-fade-in duration-300 border ${
      type === 'success' 
        ? 'bg-emerald-900/90 border-emerald-500 text-emerald-100' 
        : 'bg-red-950/90 border-red-500 text-red-100'
    }`;
    
    toast.innerHTML = `
      <span>${message}</span>
    `;

    container.appendChild(toast);

    setTimeout(() => {
      toast.classList.add('opacity-0', 'transition-opacity', 'duration-500');
      setTimeout(() => {
        toast.remove();
        if (container.children.length === 0) {
          container.remove();
        }
      }, 500);
    }, 4000);
  }

  function applySystemColors(config) {
    let styleEl = document.getElementById('system-colors-style');
    if (!styleEl) {
      styleEl = document.createElement('style');
      styleEl.id = 'system-colors-style';
      document.head.appendChild(styleEl);
    }
    const primary = config.primaryColor || '#059669';
    const accent = config.accentColor || '#10b981';
    const btnColor = config.btnColor || accent;
    const titleColor = config.titleColor || '#ffffff';
    const linkColor = config.linkColor || accent;
    const footerBgColor = config.footerBgColor || '#0c0c0c';

    function hexToRgb(hex) {
      const c = hex.replace('#', '');
      const r = parseInt(c.substring(0, 2), 16);
      const g = parseInt(c.substring(2, 4), 16);
      const b = parseInt(c.substring(4, 6), 16);
      return `${r}, ${g}, ${b}`;
    }

    styleEl.innerHTML = `
      :root {
        --color-primary: ${primary};
        --color-accent: ${accent};
        --color-btn: ${btnColor};
        --color-title: ${titleColor};
        --color-link: ${linkColor};
        --color-footer-bg: ${footerBgColor};
      }
      /* Dynamic overrides of tailwind utility boundaries */
      .text-emerald-400 { color: ${accent} !important; }
      .text-emerald-500 { color: ${primary} !important; }
      .bg-emerald-600 { background-color: ${primary} !important; }
      .bg-emerald-500 { background-color: ${accent} !important; }
      .bg-emerald-500\\/10 { background-color: rgba(${hexToRgb(accent)}, 0.1) !important; }
      .bg-emerald-600\\/10 { background-color: rgba(${hexToRgb(primary)}, 0.1) !important; }
      .border-emerald-500\\/20 { border-color: rgba(${hexToRgb(accent)}, 0.2) !important; }
      .border-emerald-500\\/15 { border-color: rgba(${hexToRgb(accent)}, 0.15) !important; }
      .hover\\:bg-emerald-500:hover { background-color: ${accent} !important; }
      .hover\\:text-emerald-400:hover { color: ${accent} !important; }
      .hover\\:border-emerald-500:hover { border-color: ${accent} !important; }
    `;
  }

  // Bind to window immediately
  window.DEFAULT_CONFIG = DEFAULT_CONFIG;
  window.INITIAL_JOBS = INITIAL_JOBS;
  window.INITIAL_BLOG = INITIAL_BLOG;
  window.getSystemConfig = getSystemConfig;
  window.saveSystemConfig = saveSystemConfig;
  window.getJobs = getJobs;
  window.saveJobs = saveJobs;
  window.getPosts = getPosts;
  window.savePosts = savePosts;
  window.getApplications = getApplications;
  window.saveApplications = saveApplications;
  window.getFavorites = getFavorites;
  window.saveFavorites = saveFavorites;
  window.toggleFavorite = toggleFavorite;
  window.getStats = getStats;
  window.saveStats = saveStats;
  window.showToast = showToast;
  window.applySystemColors = applySystemColors;

  // Run initial setup synchronously
  getJobs();
  getPosts();
  getStats();
  getApplications();
  getFavorites();
  applySystemColors(getSystemConfig());
})();

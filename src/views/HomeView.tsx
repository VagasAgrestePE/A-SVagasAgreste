import React, { useState } from 'react';
import { Search, MapPin, Sparkles, ArrowRight, ShieldCheck, CreditCard, ChevronRight, Bookmark } from 'lucide-react';
import { Job, AppStats } from '../types';

interface HomeViewProps {
  jobs: Job[];
  stats: AppStats;
  onNavigate: (view: string, params?: any) => void;
  favorites: string[];
  onToggleFavorite: (id: string) => void;
}

export default function HomeView({ jobs, stats, onNavigate, favorites, onToggleFavorite }: HomeViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchLocation, setSearchLocation] = useState('');

  // Get 3 most recent jobs
  const recentJobs = [...jobs]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 3);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onNavigate('vagas', { query: searchQuery, location: searchLocation });
  };

  return (
    <div className="space-y-12 pb-16 animate-fade-in">
      {/* Hero / Banner Section */}
      <section className="relative bg-gradient-to-br from-[#0c0c0c] via-[#080808] to-[#040404] py-20 px-4 overflow-hidden border-b border-slate-900">
        {/* Subtle background graphics */}
        <div className="absolute inset-0 opacity-15 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-emerald-650 via-transparent to-transparent"></div>
        <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-emerald-600 rounded-full blur-3xl opacity-10"></div>

        <div className="max-w-5xl mx-auto text-center relative z-10 space-y-6">
          <div className="inline-flex items-center space-x-2 bg-emerald-500/10 border border-emerald-500/20 px-3.5 py-1.5 rounded text-xs font-semibold text-emerald-400">
            <Sparkles className="w-4 h-4 text-emerald-400 animate-spin" style={{ animationDuration: '3s' }} />
            <span>Divulgação Imediata e Seleção Monitorada</span>
          </div>

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-tight font-display text-white">
            Seu próximo emprego está a um <span className="text-emerald-400 bg-[#121212]/80 px-3.5 py-1 rounded border border-emerald-500/20 shadow-lg font-mono">PIX</span> de distância
          </h1>

          <p className="text-slate-400 text-xs sm:text-sm md:text-base max-w-2xl mx-auto font-medium leading-relaxed">
            A primeira plataforma brasileira que conecta empresas e profissionais de alto nível com taxas de inscrição acessíveis liquidadas instantaneamente.
          </p>

          {/* Search Bar Form */}
          <form
            onSubmit={handleSearchSubmit}
            className="bg-[#121212] p-2.5 rounded border border-slate-800 shadow-2xl max-w-3xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-2 text-white"
            id="home-search-form"
          >
            <div className="md:col-span-5 flex items-center px-3 border-b md:border-b-0 md:border-r border-slate-800 py-1.5">
              <Search className="w-4 h-4 text-slate-500 mr-2.5 shrink-0" />
              <input
                type="text"
                placeholder="Cargo, palavra-chave ou empresa"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full text-xs font-medium focus:outline-hidden bg-transparent placeholder-slate-500 text-slate-200"
              />
            </div>
            <div className="md:col-span-4 flex items-center px-3 py-1.5">
              <MapPin className="w-4 h-4 text-slate-500 mr-2.5 shrink-0" />
              <input
                type="text"
                placeholder="Cidade ou Estado"
                value={searchLocation}
                onChange={(e) => setSearchLocation(e.target.value)}
                className="w-full text-xs font-medium focus:outline-hidden bg-transparent placeholder-slate-500 text-slate-200"
              />
            </div>
            <div className="md:col-span-3">
              <button
                type="submit"
                className="w-full h-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-2.5 px-4 rounded text-xs transition-colors cursor-pointer flex items-center justify-center space-x-1.5"
              >
                <span>Buscar Vagas</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </form>

          {/* Key tags */}
          <div className="flex flex-wrap justify-center gap-2 text-xs text-slate-500 pt-2">
            <span className="font-semibold text-slate-400">Sugestões:</span>
            <button type="button" onClick={() => { setSearchQuery('React'); onNavigate('vagas', { query: 'React' }); }} className="hover:text-emerald-400 text-slate-400 transition-colors cursor-pointer">React</button>
            <span>•</span>
            <button type="button" onClick={() => { setSearchQuery('Financeiro'); onNavigate('vagas', { query: 'Financeiro' }); }} className="hover:text-emerald-400 text-slate-400 transition-colors cursor-pointer">Financeiro</button>
            <span>•</span>
            <button type="button" onClick={() => { setSearchQuery('Vendas'); onNavigate('vagas', { query: 'Vendas' }); }} className="hover:text-emerald-400 text-slate-400 transition-colors cursor-pointer">Vendas</button>
            <span>•</span>
            <button type="button" onClick={() => { setSearchQuery('Estágio'); onNavigate('vagas', { query: 'Estágio' }); }} className="hover:text-emerald-400 text-slate-400 transition-colors cursor-pointer">Estágio</button>
          </div>
        </div>
      </section>

      {/* Statistics Section (Carbon Bento cards) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
          <div className="bg-[#121212] p-6 rounded border border-slate-800/80 shadow-xs flex flex-col items-center text-center space-y-2">
            <p className="text-emerald-400 font-extrabold text-4xl font-display">{stats.totalJobs}</p>
            <p className="text-slate-500 font-bold text-xs uppercase tracking-wider">Vagas Ativas</p>
          </div>
          <div className="bg-[#121212] p-6 rounded border border-slate-800/80 shadow-xs flex flex-col items-center text-center space-y-2">
            <p className="text-white font-extrabold text-4xl font-display">{stats.totalCompanies}</p>
            <p className="text-slate-500 font-bold text-xs uppercase tracking-wider">Empresas Parceiras</p>
          </div>
          <div className="bg-[#121212] p-6 rounded border border-slate-800/80 shadow-xs flex flex-col items-center text-center space-y-2">
            <p className="text-emerald-400 font-extrabold text-4xl font-display">{stats.totalCandidates}</p>
            <p className="text-slate-500 font-bold text-xs uppercase tracking-wider">Candidatos Inscritos</p>
          </div>
        </div>
      </section>

      {/* Como Funciona Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded border border-emerald-500/15">Praticidade Absoluta</span>
          <h2 className="text-2xl sm:text-3xl font-bold text-white font-display">Como funciona o portal?</h2>
          <p className="text-slate-400 text-xs sm:text-sm">Passos fáceis e rápidos tanto para conseguir o cargo dos sonhos quanto para recrutar novos talentos.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-[#121212] rounded p-6 border border-slate-800/80 space-y-4 shadow-xs">
            <div className="w-9 h-9 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/15 flex items-center justify-center font-extrabold text-base">1</div>
            <h3 className="font-bold text-white text-sm font-display">Escolha a Vaga</h3>
            <p className="text-slate-400 text-xs leading-relaxed">Navegue pelas centenas de vagas disponíveis diariamente filtrando por cargo, localização, salário ou formato de contratação ideal.</p>
          </div>
          <div className="bg-[#121212] rounded p-6 border border-slate-800/80 space-y-4 shadow-xs">
            <div className="w-9 h-9 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/15 flex items-center justify-center font-extrabold text-base">2</div>
            <h3 className="font-bold text-white text-sm font-display">Inscreva-se e pague o PIX</h3>
            <p className="text-slate-400 text-xs leading-relaxed">Preencha seus dados de contato, anexe seu currículo e escaneie o QR Code PIX para liquidar instantaneamente a pequena taxa administrativa.</p>
          </div>
          <div className="bg-[#121212] rounded p-6 border border-slate-800/80 space-y-4 shadow-xs">
            <div className="w-9 h-9 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/15 flex items-center justify-center font-extrabold text-base">3</div>
            <h3 className="font-bold text-white text-sm font-display">Acompanhe a Seleção</h3>
            <p className="text-slate-400 text-xs leading-relaxed">Seu perfil segue diretamente com prioridade para a análise do RH da empresa parceira, com feedback enviado ao seu e-mail cadastrado.</p>
          </div>
        </div>
      </section>

      {/* Recent Jobs Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex justify-between items-end">
          <div className="space-y-1">
            <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest">Oportunidades</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white font-display">Vagas Recentes</h2>
          </div>
          <button
            onClick={() => onNavigate('vagas')}
            className="text-xs font-bold text-emerald-400 hover:text-emerald-300 flex items-center space-x-1 transition-colors cursor-pointer"
          >
            <span>Ver todas as vagas</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Jobs List Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {recentJobs.length > 0 ? (
            recentJobs.map((job) => {
              const isFav = favorites.includes(job.id);
              return (
                <div
                  key={job.id}
                  id={`recent-job-card-${job.id}`}
                  className="bg-[#121212] border border-slate-800/80 rounded p-5 shadow-xs hover:border-slate-700/80 transition-all flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    <div className="flex justify-between items-start">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 bg-emerald-500/10 border border-emerald-500/15 px-2.5 py-0.5 rounded">
                        {job.contractType}
                      </span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onToggleFavorite(job.id);
                        }}
                        className="p-1 rounded text-slate-500 hover:text-red-400 hover:bg-slate-800 transition-colors cursor-pointer"
                      >
                        <Bookmark className={`w-4 h-4 ${isFav ? 'fill-red-500 text-red-500' : ''}`} />
                      </button>
                    </div>

                    <div>
                      <h3 className="font-bold text-white text-sm sm:text-base line-clamp-1 font-display">
                        {job.title}
                      </h3>
                      <p className="text-[11px] text-slate-450 font-semibold mt-0.5">{job.company}</p>
                    </div>

                    <div className="flex flex-wrap gap-y-2 text-xs text-slate-400 font-medium">
                      <div className="flex items-center mr-3">
                        <MapPin className="w-3.5 h-3.5 mr-1 text-slate-500" />
                        <span>{job.city} - {job.state}</span>
                      </div>
                    </div>
                  </div>

                  <div className="border-t border-slate-800/60 pt-3 flex items-center justify-between">
                    <div>
                      <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Salário Oferecido</p>
                      <p className="text-xs sm:text-sm font-bold text-emerald-400 font-mono">{job.salary}</p>
                    </div>
                    <button
                      onClick={() => onNavigate('vaga-detalhes', { jobId: job.id })}
                      className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs py-1.5 px-3 rounded transition-colors cursor-pointer"
                    >
                      Ver Detalhes
                    </button>
                  </div>
                </div>
              );
            })
          ) : (
            <p className="text-center text-slate-500 col-span-3 py-6">Nenhuma vaga cadastrada no momento.</p>
          )}
        </div>
      </section>

      {/* Safety Highlight banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#0c0c0c] rounded p-8 md:p-12 border border-slate-900 flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_bottom_left,_var(--tw-gradient-stops))] from-emerald-600 to-transparent"></div>
          
          <div className="space-y-4 max-w-xl relative z-10">
            <div className="inline-flex items-center space-x-2 bg-emerald-500/10 border border-emerald-500/20 px-3.5 py-1.5 rounded text-xs font-semibold text-emerald-400">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Garantias VagasPIX</span>
            </div>
            <h3 className="text-white font-bold text-2xl sm:text-3xl leading-tight font-display">
              Segurança e Transparência em Cada Processo Seletivo
            </h3>
            <p className="text-slate-400 text-xs leading-relaxed">
              Diferente de portais que vendem assinaturas recorrentes caras, nós operamos com taxas únicas por inscrição em vagas. Se a vaga for cancelada antes do início do processo seletivo, reembolsamos seu PIX integralmente.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 shrink-0 w-full md:w-auto relative z-10">
            <div className="bg-[#121212] border border-slate-800 p-4 rounded text-center">
              <CreditCard className="w-5 h-5 text-emerald-400 mx-auto mb-2" />
              <p className="text-white text-xs font-bold font-display">Taxas Únicas</p>
              <p className="text-slate-500 text-[10px] mt-1">Sem assinatura mensal</p>
            </div>
            <div className="bg-[#121212] border border-slate-800 p-4 rounded text-center">
              <ShieldCheck className="w-5 h-5 text-emerald-400 mx-auto mb-2" />
              <p className="text-white text-xs font-bold font-display">Reembolso</p>
              <p className="text-slate-500 text-[10px] mt-1">Garantido por contrato</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

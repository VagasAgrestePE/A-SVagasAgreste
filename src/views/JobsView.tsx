import React, { useState, useEffect } from 'react';
import { Search, MapPin, Briefcase, Bookmark, SlidersHorizontal, ArrowUpDown, RefreshCw } from 'lucide-react';
import { Job } from '../types';

interface JobsViewProps {
  jobs: Job[];
  onNavigate: (view: string, params?: any) => void;
  favorites: string[];
  onToggleFavorite: (id: string) => void;
  initialFilters?: {
    query?: string;
    location?: string;
    filterFavorites?: boolean;
  };
}

export default function JobsView({ jobs, onNavigate, favorites, onToggleFavorite, initialFilters }: JobsViewProps) {
  const [searchQuery, setSearchQuery] = useState(initialFilters?.query || '');
  const [searchLocation, setSearchLocation] = useState(initialFilters?.location || '');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [salaryRange, setSalaryRange] = useState<string>('all');
  const [showOnlyFavorites, setShowOnlyFavorites] = useState(initialFilters?.filterFavorites || false);
  const [sortBy, setSortBy] = useState<'recent' | 'views'>('recent');

  // Handle updates if initialFilters changes
  useEffect(() => {
    if (initialFilters) {
      if (initialFilters.query !== undefined) setSearchQuery(initialFilters.query);
      if (initialFilters.location !== undefined) setSearchLocation(initialFilters.location);
      if (initialFilters.filterFavorites !== undefined) setShowOnlyFavorites(initialFilters.filterFavorites);
    }
  }, [initialFilters]);

  // Clean raw salary for numerical comparisons if needed
  const parseSalaryValue = (salaryStr: string): number => {
    const numbers = salaryStr.replace(/[^\d]/g, '');
    return numbers ? parseInt(numbers, 10) / 100 : 0;
  };

  // Filtering Logic
  const filteredJobs = jobs.filter((job) => {
    // Search query matches title, company, or description
    const matchesQuery = searchQuery
      ? job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.description.toLowerCase().includes(searchQuery.toLowerCase())
      : true;

    // Location matches city or state
    const matchesLocation = searchLocation
      ? job.city.toLowerCase().includes(searchLocation.toLowerCase()) ||
        job.state.toLowerCase().includes(searchLocation.toLowerCase())
      : true;

    // Contract type matches
    const matchesType = selectedType === 'all' ? true : job.contractType === selectedType;

    // Favorites match
    const matchesFavorites = showOnlyFavorites ? favorites.includes(job.id) : true;

    // Salary range matches
    let matchesSalary = true;
    if (salaryRange !== 'all') {
      const salVal = parseSalaryValue(job.salary);
      if (salaryRange === 'under-3') {
        matchesSalary = salVal < 3000;
      } else if (salaryRange === '3-7') {
        matchesSalary = salVal >= 3000 && salVal <= 7000;
      } else if (salaryRange === 'above-7') {
        matchesSalary = salVal > 7000;
      }
    }

    return matchesQuery && matchesLocation && matchesType && matchesFavorites && matchesSalary;
  });

  // Sorting
  const sortedJobs = [...filteredJobs].sort((a, b) => {
    if (sortBy === 'recent') {
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    } else {
      return b.views - a.views;
    }
  });

  const handleClearFilters = () => {
    setSearchQuery('');
    setSearchLocation('');
    setSelectedType('all');
    setSalaryRange('all');
    setShowOnlyFavorites(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 animate-fade-in">
      
      {/* Header and Counters */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-900 pb-6">
        <div>
          <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest bg-emerald-500/10 border border-emerald-500/15 px-2.5 py-0.5 rounded">
            Painel de Oportunidades
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold text-white font-display mt-2">
            {showOnlyFavorites ? 'Minhas Vagas Favoritas' : 'Vagas de Emprego Disponíveis'}
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Exibindo <strong className="text-slate-300 font-semibold">{sortedJobs.length}</strong> de <strong className="text-slate-300 font-semibold">{jobs.length}</strong> vagas cadastradas no portal.
          </p>
        </div>

        {/* Sort select */}
        <div className="flex items-center space-x-2 w-full sm:w-auto shrink-0">
          <ArrowUpDown className="w-4 h-4 text-slate-500 shrink-0" />
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as 'recent' | 'views')}
            className="w-full sm:w-auto bg-[#121212] border border-slate-800 text-slate-300 text-xs font-bold py-2 px-3 rounded focus:outline-hidden focus:border-emerald-500"
          >
            <option value="recent">Mais Recentes</option>
            <option value="views">Mais Visualizadas</option>
          </select>
        </div>
      </div>

      {/* Main Grid: Filters Sidebar + Jobs Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Filters Sidebar */}
        <aside className="lg:col-span-1 bg-[#121212] p-6 rounded border border-slate-800/80 shadow-xs h-fit space-y-6">
          <div className="flex justify-between items-center pb-4 border-b border-slate-800/60">
            <h3 className="font-bold text-white text-sm flex items-center space-x-2 font-display">
              <SlidersHorizontal className="w-4 h-4 text-emerald-400" />
              <span>Filtros Integrados</span>
            </h3>
            <button
              onClick={handleClearFilters}
              className="text-[11px] font-bold text-slate-500 hover:text-emerald-400 transition-colors flex items-center space-x-1 cursor-pointer"
            >
              <RefreshCw className="w-3 h-3" />
              <span>Limpar</span>
            </button>
          </div>

          {/* Text Search */}
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider">Palavra-chave</label>
            <div className="relative">
              <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-500" />
              <input
                type="text"
                placeholder="Cargo, empresa..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-2 rounded border border-slate-800 text-xs bg-[#0c0c0c] text-white focus:outline-hidden focus:border-emerald-500"
              />
            </div>
          </div>

          {/* Location Search */}
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider">Localização</label>
            <div className="relative">
              <MapPin className="absolute left-3 top-2.5 w-4 h-4 text-slate-500" />
              <input
                type="text"
                placeholder="Cidade ou Estado..."
                value={searchLocation}
                onChange={(e) => setSearchLocation(e.target.value)}
                className="w-full pl-9 pr-3 py-2 rounded border border-slate-800 text-xs bg-[#0c0c0c] text-white focus:outline-hidden focus:border-emerald-500"
              />
            </div>
          </div>

          {/* Contract Type Filter */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider">Contratação</label>
            <div className="space-y-1.5">
              {[
                { id: 'all', label: 'Todos os tipos' },
                { id: 'CLT', label: 'CLT' },
                { id: 'PJ', label: 'PJ' },
                { id: 'Estágio', label: 'Estágio' },
                { id: 'Freelancer', label: 'Freelancer' },
                { id: 'Temporário', label: 'Temporário' },
              ].map((type) => (
                <label key={type.id} className="flex items-center space-x-2 text-xs font-semibold text-slate-400 hover:text-white cursor-pointer">
                  <input
                    type="radio"
                    name="contract-type"
                    checked={selectedType === type.id}
                    onChange={() => setSelectedType(type.id)}
                    className="rounded-full border-slate-700 text-emerald-500 focus:ring-emerald-500 bg-[#0c0c0c]"
                  />
                  <span>{type.label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Salary Filter */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider">Faixa Salarial</label>
            <div className="space-y-1.5">
              {[
                { id: 'all', label: 'Qualquer valor' },
                { id: 'under-3', label: 'Abaixo de R$ 3.000,00' },
                { id: '3-7', label: 'R$ 3.000,00 a R$ 7.000,00' },
                { id: 'above-7', label: 'Acima de R$ 7.000,00' },
              ].map((range) => (
                <label key={range.id} className="flex items-center space-x-2 text-xs font-semibold text-slate-400 hover:text-white cursor-pointer">
                  <input
                    type="radio"
                    name="salary-range"
                    checked={salaryRange === range.id}
                    onChange={() => setSalaryRange(range.id)}
                    className="rounded-full border-slate-700 text-emerald-500 focus:ring-emerald-500 bg-[#0c0c0c]"
                  />
                  <span>{range.label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Favorites filter toggle */}
          <div className="pt-4 border-t border-slate-800/60 flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400">Ver Favoritos</span>
            <button
              onClick={() => setShowOnlyFavorites(!showOnlyFavorites)}
              className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-hidden ${
                showOnlyFavorites ? 'bg-emerald-600' : 'bg-slate-800'
              }`}
            >
              <span
                className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow-sm ring-0 transition duration-200 ease-in-out ${
                  showOnlyFavorites ? 'translate-x-4' : 'translate-x-0'
                }`}
              />
            </button>
          </div>
        </aside>

        {/* Jobs List */}
        <section className="lg:col-span-3 space-y-4">
          {sortedJobs.length > 0 ? (
            sortedJobs.map((job) => {
              const isFav = favorites.includes(job.id);
              const pubDate = new Date(job.createdAt).toLocaleDateString('pt-BR');
              return (
                <div
                  key={job.id}
                  id={`job-card-${job.id}`}
                  onClick={() => onNavigate('vaga-detalhes', { jobId: job.id })}
                  className="bg-[#121212] border border-slate-800/80 hover:border-slate-700/80 rounded p-5 shadow-xs transition-all flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 cursor-pointer relative group"
                >
                  <div className="space-y-2 max-w-xl">
                    <div className="flex flex-wrap gap-2 items-center">
                      <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/15 px-2 py-0.5 rounded uppercase tracking-wider">
                        {job.contractType}
                      </span>
                      <span className="text-[10px] text-slate-550 font-semibold">
                        Publicado em {pubDate}
                      </span>
                    </div>

                    <div>
                      <h2 className="text-base font-bold text-white group-hover:text-emerald-400 transition-colors font-display">
                        {job.title}
                      </h2>
                      <p className="text-xs font-semibold text-slate-400 mt-0.5">{job.company}</p>
                    </div>

                    <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-500 font-semibold">
                      <div className="flex items-center">
                        <MapPin className="w-3.5 h-3.5 mr-1 text-slate-600" />
                        <span>{job.city} - {job.state}</span>
                      </div>
                      <div className="flex items-center">
                        <Briefcase className="w-3.5 h-3.5 mr-1 text-slate-600" />
                        <span>Taxa de inscrição: R$ {job.applicationFee.toFixed(2).replace('.', ',')}</span>
                      </div>
                    </div>
                  </div>

                  {/* Actions / Cost Column */}
                  <div className="flex sm:flex-col items-end justify-between w-full sm:w-auto shrink-0 border-t sm:border-t-0 pt-3 sm:pt-0 border-slate-800/60">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleFavorite(job.id);
                      }}
                      className="p-1.5 text-slate-500 hover:text-red-400 hover:bg-slate-850 rounded transition-colors cursor-pointer mr-2 sm:mr-0 sm:mb-2"
                      title="Salvar Vaga"
                    >
                      <Bookmark className={`w-4.5 h-4.5 ${isFav ? 'fill-red-500 text-red-500' : ''}`} />
                    </button>

                    <div className="text-right">
                      <p className="text-[9px] text-slate-500 font-extrabold uppercase tracking-wider">Salário Fixo</p>
                      <p className="text-sm font-bold text-emerald-400 font-mono">{job.salary}</p>
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="bg-[#121212] rounded border border-slate-800 p-12 text-center space-y-4">
              <Search className="w-12 h-12 text-slate-650 mx-auto" />
              <div>
                <h3 className="font-bold text-white text-base font-display">Nenhuma vaga encontrada</h3>
                <p className="text-xs text-slate-450 mt-1 max-w-sm mx-auto">Não encontramos oportunidades correspondentes aos seus filtros. Tente reduzir as restrições ou mudar a palavra-chave.</p>
              </div>
              <button
                onClick={handleClearFilters}
                className="bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20 border border-emerald-500/15 font-bold text-xs py-2 px-4 rounded transition-colors cursor-pointer"
              >
                Limpar Todos os Filtros
              </button>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

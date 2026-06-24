import React, { useState, useEffect } from 'react';
import { ArrowLeft, MapPin, Calendar, Clock, Share2, Heart, ShieldCheck, ArrowRight } from 'lucide-react';
import { Job, Application } from '../types';
import PixModal from '../components/PixModal';

interface JobDetailsViewProps {
  jobId: string;
  jobs: Job[];
  onNavigate: (view: string, params?: any) => void;
  favorites: string[];
  onToggleFavorite: (id: string) => void;
  onIncrementViews: (id: string) => void;
  onAddApplication: (application: Application) => void;
}

export default function JobDetailsView({
  jobId,
  jobs,
  onNavigate,
  favorites,
  onToggleFavorite,
  onIncrementViews,
  onAddApplication
}: JobDetailsViewProps) {
  const [showPixModal, setShowPixModal] = useState(false);
  const [, setShared] = useState(false);

  const job = jobs.find((j) => j.id === jobId);

  // Increment views on mount
  useEffect(() => {
    if (job) {
      onIncrementViews(job.id);
    }
  }, [jobId]);

  if (!job) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center space-y-4">
        <h2 className="text-xl font-bold text-white font-display">Vaga não encontrada</h2>
        <p className="text-xs text-slate-400">A vaga selecionada pode ter sido removida ou expirada pelo administrador.</p>
        <button
          onClick={() => onNavigate('vagas')}
          className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs py-2 px-4 rounded cursor-pointer transition-colors"
        >
          Voltar para as vagas
        </button>
      </div>
    );
  }

  const isFav = favorites.includes(job.id);
  const pubDate = new Date(job.createdAt).toLocaleDateString('pt-BR');
  const endDate = new Date(job.endDate).toLocaleDateString('pt-BR');

  // Sharing links (Dynamic & Functional)
  const shareText = encodeURIComponent(`Vaga de emprego ativa: ${job.title} na ${job.company}. Candidate-se já no VagasPIX!`);
  const shareUrl = encodeURIComponent(window.location.href);

  const shareWhatsApp = () => {
    window.open(`https://api.whatsapp.com/send?text=${shareText}%20${shareUrl}`, '_blank');
    triggerSharedFeedback();
  };

  const shareLinkedIn = () => {
    window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`, '_blank');
    triggerSharedFeedback();
  };

  const shareFacebook = () => {
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`, '_blank');
    triggerSharedFeedback();
  };

  const triggerSharedFeedback = () => {
    setShared(true);
    setTimeout(() => setShared(false), 2000);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 animate-fade-in relative">
      
      {/* Back link */}
      <button
        onClick={() => onNavigate('vagas')}
        className="flex items-center space-x-1.5 text-slate-455 hover:text-white transition-colors font-bold text-xs cursor-pointer w-fit"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Voltar para Oportunidades</span>
      </button>

      {/* Main Grid: Info card left, side metadata card right */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left details pane */}
        <section className="lg:col-span-2 space-y-6">
          <div className="bg-[#121212] rounded p-6 sm:p-8 border border-slate-800/80 shadow-xs space-y-6">
            
            {/* Header info */}
            <div className="space-y-4 border-b border-slate-800/60 pb-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/15 px-2.5 py-0.5 rounded uppercase tracking-wider">
                  Contratação {job.contractType}
                </span>
                <span className="text-[11px] text-slate-450 font-semibold flex items-center">
                  <Calendar className="w-3.5 h-3.5 mr-1 text-slate-500" />
                  Divulgada em {pubDate}
                </span>
              </div>

              <div>
                <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-white font-display tracking-tight leading-tight">
                  {job.title}
                </h1>
                <p className="text-sm font-semibold text-slate-400 mt-1">{job.company}</p>
              </div>

              <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-slate-450 font-semibold">
                <div className="flex items-center">
                  <MapPin className="w-4 h-4 mr-1 text-slate-650" />
                  <span>{job.city} - {job.state}</span>
                </div>
                <div className="flex items-center">
                  <Clock className="w-4 h-4 mr-1 text-slate-650" />
                  <span>Jornada: {job.workHours}</span>
                </div>
              </div>
            </div>

            {/* Descrição */}
            <div className="space-y-3">
              <h3 className="font-bold text-white text-base font-display">Descrição da Vaga</h3>
              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed whitespace-pre-line">
                {job.description}
              </p>
            </div>

            {/* Requisitos */}
            <div className="space-y-3 pt-2">
              <h3 className="font-bold text-white text-base font-display">Requisitos Obrigatórios</h3>
              <ul className="space-y-2 text-slate-300 text-xs sm:text-sm">
                {job.requirements.map((req, idx) => (
                  <li key={idx} className="flex items-start">
                    <span className="text-emerald-450 mr-2 shrink-0 mt-1">•</span>
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Benefícios */}
            <div className="space-y-3 pt-2">
              <h3 className="font-bold text-white text-base font-display">Benefícios Inclusos</h3>
              <ul className="space-y-2 text-slate-300 text-xs sm:text-sm">
                {job.benefits.map((ben, idx) => (
                  <li key={idx} className="flex items-start">
                    <span className="text-emerald-400 mr-2 shrink-0 mt-1">✓</span>
                    <span>{ben}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Compartilhamento */}
            <div className="border-t border-slate-800/60 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
              <span className="text-xs font-bold text-slate-450 uppercase tracking-wider flex items-center">
                <Share2 className="w-4 h-4 mr-1.5 text-slate-500" /> Compartilhe esta vaga:
              </span>
              <div className="flex items-center space-x-2 w-full sm:w-auto justify-end">
                <button
                  onClick={shareWhatsApp}
                  className="px-3.5 py-2 bg-emerald-500/10 border border-emerald-500/15 text-emerald-450 hover:bg-emerald-500/20 font-bold text-xs rounded transition-colors cursor-pointer"
                >
                  WhatsApp
                </button>
                <button
                  onClick={shareLinkedIn}
                  className="px-3.5 py-2 bg-emerald-500/10 border border-emerald-500/15 text-emerald-450 hover:bg-emerald-500/20 font-bold text-xs rounded transition-colors cursor-pointer"
                >
                  LinkedIn
                </button>
                <button
                  onClick={shareFacebook}
                  className="px-3.5 py-2 bg-[#2d2d2d] hover:bg-[#3d3d3d] text-slate-300 font-bold text-xs rounded transition-colors cursor-pointer"
                >
                  Facebook
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Right sticky sidebar card */}
        <section className="space-y-6">
          <div className="bg-[#121212] rounded p-6 border border-slate-800/80 shadow-xs space-y-6 lg:sticky lg:top-24">
            
            {/* Financial indicators */}
            <div className="space-y-4">
              <div className="bg-[#0c0c0c] rounded p-4 border border-slate-800/80">
                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Salário Oferecido</p>
                <p className="text-2xl font-bold text-emerald-400 font-mono mt-1">{job.salary}</p>
                <span className="text-[10px] text-slate-500 font-semibold">Regime de Contratação Fixo</span>
              </div>

              <div className="bg-[#0c0c0c] rounded p-4 border border-slate-800/80 flex justify-between items-center">
                <div>
                  <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Taxa de Inscrição (PIX)</p>
                  <p className="text-base font-bold text-white font-mono mt-0.5">R$ {job.applicationFee.toFixed(2).replace('.', ',')}</p>
                </div>
                <ShieldCheck className="w-8 h-8 text-emerald-400 shrink-0" />
              </div>
            </div>

            {/* Date and view indicators */}
            <div className="text-xs text-slate-400 font-medium space-y-2 border-t border-slate-800/60 pt-4">
              <div className="flex justify-between">
                <span>Inscrições abertas até:</span>
                <span className="font-bold text-slate-200">{endDate}</span>
              </div>
              <div className="flex justify-between">
                <span>Visualizações do anúncio:</span>
                <span className="font-bold text-slate-200">{job.views} visualizações</span>
              </div>
            </div>

            {/* CTAs */}
            <div className="space-y-3 pt-2">
              <button
                onClick={() => setShowPixModal(true)}
                className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold py-3.5 px-4 rounded text-sm transition-colors cursor-pointer flex items-center justify-center space-x-2 shadow-xs"
              >
                <span>Inscrever-se para a Vaga</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => onToggleFavorite(job.id)}
                className={`w-full font-bold py-3 px-4 rounded text-xs transition-colors cursor-pointer border flex items-center justify-center space-x-1.5 ${
                  isFav
                    ? 'bg-red-500/10 text-red-400 border-red-500/20 hover:bg-red-500/20'
                    : 'bg-[#121212] text-slate-300 border-slate-800 hover:bg-slate-850 hover:text-white'
                }`}
              >
                <Heart className={`w-4 h-4 ${isFav ? 'fill-red-500 text-red-500' : ''}`} />
                <span>{isFav ? 'Vaga Salva nos Favoritos' : 'Salvar nos Favoritos'}</span>
              </button>
            </div>

            {/* Safe platform compliance badge */}
            <div className="border-t border-slate-800/60 pt-4 flex items-center space-x-2.5">
              <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
              <p className="text-[10px] text-slate-550 font-medium leading-normal">
                Nossa plataforma intermedia as taxas. O valor fica retido e só é liquidado à empresa após o envio comprovado do currículo ao departamento de RH.
              </p>
            </div>
          </div>
        </section>
      </div>

      {/* PIX Modal Application Popup */}
      {showPixModal && (
        <PixModal
          job={job}
          onClose={() => setShowPixModal(false)}
          onSuccess={(newApp) => {
            onAddApplication(newApp);
            // Modal internally redirects to step 3 success state, we don't force-close it yet so candidate can see confirmation
          }}
        />
      )}
    </div>
  );
}

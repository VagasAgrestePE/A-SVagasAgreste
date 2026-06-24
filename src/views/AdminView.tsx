import React, { useState } from 'react';
import { Briefcase, FileText, Users, LogOut, Plus, Trash2, Edit2, X, Settings, ShieldCheck, KeyRound } from 'lucide-react';
import { Job, BlogPost, Application, AppStats } from '../types';

interface AdminViewProps {
  jobs: Job[];
  posts: BlogPost[];
  applications: Application[];
  stats: AppStats;
  onUpdateJobs: (jobs: Job[]) => void;
  onUpdatePosts: (posts: BlogPost[]) => void;
  onUpdateApplications: (apps: Application[]) => void;
  onUpdateStats: (stats: AppStats) => void;
}

export default function AdminView({
  jobs,
  posts,
  applications,
  stats,
  onUpdateJobs,
  onUpdatePosts,
  onUpdateApplications,
  onUpdateStats
}: AdminViewProps) {
  // Login State
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  // Tab State
  const [activeTab, setActiveTab] = useState<'vagas' | 'blog' | 'candidaturas' | 'config'>('vagas');

  // Form State - Jobs
  const [showJobForm, setShowJobForm] = useState(false);
  const [editingJobId, setEditingJobId] = useState<string | null>(null);
  const [jobTitle, setJobTitle] = useState('');
  const [jobCompany, setJobCompany] = useState('');
  const [jobCity, setJobCity] = useState('');
  const [jobState, setJobState] = useState('');
  const [jobSalary, setJobSalary] = useState('');
  const [jobType, setJobType] = useState<Job['contractType']>('CLT');
  const [jobDesc, setJobDesc] = useState('');
  const [jobReqs, setJobReqs] = useState('');
  const [jobBens, setJobBens] = useState('');
  const [jobHours, setJobHours] = useState('');
  const [jobFee, setJobFee] = useState(10);
  const [jobEndDate, setJobEndDate] = useState('');

  // Form State - Blog
  const [showBlogForm, setShowBlogForm] = useState(false);
  const [editingPostId, setEditingPostId] = useState<string | null>(null);
  const [postTitle, setPostTitle] = useState('');
  const [postImage, setPostImage] = useState('');
  const [postCategory, setPostCategory] = useState<BlogPost['category']>('Notícias');
  const [postContent, setPostContent] = useState('');
  const [postDate, setPostDate] = useState('');

  // Config State
  const [customTotalJobs, setCustomTotalJobs] = useState(stats.totalJobs);
  const [customTotalCompanies, setCustomTotalCompanies] = useState(stats.totalCompanies);
  const [customTotalCandidates, setCustomTotalCandidates] = useState(stats.totalCandidates);

  // Authentication
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === 'admin' && password === 'admin123') {
      setIsLoggedIn(true);
      setLoginError('');
    } else {
      setLoginError('Credenciais incorretas. Usuário padrão: admin / Senha: admin123');
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUsername('');
    setPassword('');
  };

  // Job CRUD operations
  const handleOpenJobForm = (jobToEdit?: Job) => {
    if (jobToEdit) {
      setEditingJobId(jobToEdit.id);
      setJobTitle(jobToEdit.title);
      setJobCompany(jobToEdit.company);
      setJobCity(jobToEdit.city);
      setJobState(jobToEdit.state);
      setJobSalary(jobToEdit.salary);
      setJobType(jobToEdit.contractType);
      setJobDesc(jobToEdit.description);
      setJobReqs(jobToEdit.requirements.join('\n'));
      setJobBens(jobToEdit.benefits.join('\n'));
      setJobHours(jobToEdit.workHours);
      setJobFee(jobToEdit.applicationFee);
      setJobEndDate(jobToEdit.endDate);
    } else {
      setEditingJobId(null);
      setJobTitle('');
      setJobCompany('');
      setJobCity('');
      setJobState('');
      setJobSalary('');
      setJobType('CLT');
      setJobDesc('');
      setJobReqs('');
      setJobBens('');
      setJobHours('Segunda a Sexta, das 8h às 17h');
      setJobFee(10);
      setJobEndDate(new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]); // 30 days from now
    }
    setShowJobForm(true);
  };

  const handleSaveJob = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanReqs = jobReqs.split('\n').filter(r => r.trim() !== '');
    const cleanBens = jobBens.split('\n').filter(b => b.trim() !== '');

    if (editingJobId) {
      const updated = jobs.map(j => {
        if (j.id === editingJobId) {
          return {
            ...j,
            title: jobTitle,
            company: jobCompany,
            city: jobCity,
            state: jobState,
            salary: jobSalary,
            contractType: jobType,
            description: jobDesc,
            requirements: cleanReqs,
            benefits: cleanBens,
            workHours: jobHours,
            applicationFee: Number(jobFee),
            endDate: jobEndDate
          };
        }
        return j;
      });
      onUpdateJobs(updated);
    } else {
      const newJob: Job = {
        id: 'job-' + Date.now(),
        title: jobTitle,
        company: jobCompany,
        city: jobCity,
        state: jobState.toUpperCase(),
        salary: jobSalary || 'A combinar',
        contractType: jobType,
        description: jobDesc,
        requirements: cleanReqs,
        benefits: cleanBens,
        workHours: jobHours,
        createdAt: new Date().toISOString().split('T')[0],
        endDate: jobEndDate,
        applicationFee: Number(jobFee),
        views: 0
      };
      onUpdateJobs([newJob, ...jobs]);
      // Increment active job count in stats automatically
      onUpdateStats({ ...stats, totalJobs: stats.totalJobs + 1 });
    }
    setShowJobForm(false);
  };

  const handleDeleteJob = (id: string) => {
    if (confirm('Tem certeza de que deseja excluir esta vaga?')) {
      const filtered = jobs.filter(j => j.id !== id);
      onUpdateJobs(filtered);
      onUpdateStats({ ...stats, totalJobs: Math.max(0, stats.totalJobs - 1) });
    }
  };

  // Blog CRUD operations
  const handleOpenBlogForm = (postToEdit?: BlogPost) => {
    if (postToEdit) {
      setEditingPostId(postToEdit.id);
      setPostTitle(postToEdit.title);
      setPostImage(postToEdit.image);
      setPostCategory(postToEdit.category);
      setPostContent(postToEdit.content);
      setPostDate(postToEdit.date);
    } else {
      setEditingPostId(null);
      setPostTitle('');
      setPostImage('https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&q=80&w=800');
      setPostCategory('Notícias');
      setPostContent('');
      setPostDate(new Date().toISOString().split('T')[0]);
    }
    setShowBlogForm(true);
  };

  const handleSaveBlogPost = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingPostId) {
      const updated = posts.map(p => {
        if (p.id === editingPostId) {
          return {
            ...p,
            title: postTitle,
            image: postImage,
            category: postCategory,
            content: postContent,
            date: postDate
          };
        }
        return p;
      });
      onUpdatePosts(updated);
    } else {
      const newPost: BlogPost = {
        id: 'post-' + Date.now(),
        title: postTitle,
        image: postImage,
        category: postCategory,
        content: postContent,
        date: postDate
      };
      onUpdatePosts([newPost, ...posts]);
    }
    setShowBlogForm(false);
  };

  const handleDeleteBlogPost = (id: string) => {
    if (confirm('Tem certeza de que deseja excluir este artigo?')) {
      const filtered = posts.filter(p => p.id !== id);
      onUpdatePosts(filtered);
    }
  };

  // Candidate state updates
  const handleToggleAppStatus = (id: string) => {
    const updated = applications.map(app => {
      if (app.id === id) {
        return { ...app, status: app.status === 'Pago' ? 'Aprovado' : 'Pago' as any };
      }
      return app;
    });
    onUpdateApplications(updated);
  };

  const handleDeleteApplication = (id: string) => {
    if (confirm('Tem certeza de que deseja excluir esta candidatura?')) {
      const filtered = applications.filter(app => app.id !== id);
      onUpdateApplications(filtered);
      onUpdateStats({ ...stats, totalCandidates: Math.max(0, stats.totalCandidates - 1) });
    }
  };

  const handleSaveStatsConfig = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateStats({
      totalJobs: Number(customTotalJobs),
      totalCompanies: Number(customTotalCompanies),
      totalCandidates: Number(customTotalCandidates)
    });
    alert('Estatísticas do portal atualizadas!');
  };

  // Render Login screen if not authenticated
  if (!isLoggedIn) {
    return (
      <div className="max-w-md mx-auto px-4 py-16 animate-fade-in">
        <div className="bg-[#121212] rounded p-8 border border-slate-800 shadow-2xl space-y-6">
          <div className="text-center space-y-2">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded bg-emerald-500/10 text-emerald-405">
              <KeyRound className="w-6 h-6 animate-pulse" />
            </div>
            <h2 className="text-xl font-bold text-white font-display">Painel Administrativo</h2>
            <p className="text-xs text-slate-400">Entre com as credenciais padrão do administrador para gerenciar o portal.</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1">Usuário</label>
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-3.5 py-2 rounded border border-slate-800 text-xs text-white focus:outline-hidden focus:border-emerald-500 bg-[#0c0c0c] font-medium"
                placeholder="Ex: admin"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1">Senha PIN</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-3.5 py-2 rounded border border-slate-800 text-xs text-white focus:outline-hidden focus:border-emerald-500 bg-[#0c0c0c] font-medium"
                placeholder="Ex: admin123"
              />
            </div>

            {loginError && <p className="text-xs font-bold text-red-400">{loginError}</p>}

            <button
              type="submit"
              className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-2.5 px-4 rounded text-xs transition-colors cursor-pointer"
            >
              Acessar Painel
            </button>
          </form>

          <div className="border-t border-slate-850 pt-4 text-center">
            <span className="text-[10px] text-slate-500 font-mono tracking-widest uppercase">Acesso seguro SSL</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fade-in">
      
      {/* Admin header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-[#121212] text-white rounded p-6 sm:px-8 border border-slate-800/80">
        <div>
          <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest bg-emerald-500/10 border border-emerald-500/15 px-2.5 py-0.5 rounded">
            Painel Geral Autenticado
          </span>
          <h1 className="text-xl sm:text-2xl font-bold font-display mt-1.5">Área Administrativa</h1>
          <p className="text-xs text-slate-405 mt-0.5">Gerenciador unificado de vagas, publicações de blog e acompanhamento de candidatos.</p>
        </div>

        <button
          onClick={handleLogout}
          className="px-4 py-2 bg-[#1e1e1e] hover:bg-red-950/40 hover:text-red-300 hover:border-red-900 border border-slate-800 text-slate-300 font-bold text-xs rounded transition-colors cursor-pointer flex items-center space-x-1.5 self-stretch sm:self-auto justify-center"
        >
          <LogOut className="w-4 h-4" />
          <span>Sair do Painel</span>
        </button>
      </div>

      {/* Admin Nav Tabs */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-2 border-b border-slate-900">
        {[
          { id: 'vagas', label: 'Gerenciar Vagas', icon: Briefcase },
          { id: 'blog', label: 'Gerenciar Publicações', icon: FileText },
          { id: 'candidaturas', label: 'Candidatos Inscritos', icon: Users },
          { id: 'config', label: 'Configurações', icon: Settings },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id as any);
                setShowJobForm(false);
                setShowBlogForm(false);
              }}
              className={`flex items-center space-x-2 px-4 py-1.5 rounded text-xs font-bold transition-colors shrink-0 cursor-pointer border ${
                isActive
                  ? 'bg-emerald-600 text-white border-emerald-500 shadow-xs'
                  : 'bg-[#121212] text-slate-400 border-slate-800 hover:bg-[#1c1c1c] hover:text-white'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* VIEW: Jobs Tab */}
      {activeTab === 'vagas' && !showJobForm && (
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-base font-bold text-white font-display">Vagas Ativas ({jobs.length})</h2>
            <button
              onClick={() => handleOpenJobForm()}
              className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs py-2 px-3.5 rounded cursor-pointer flex items-center space-x-1.5 transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>Adicionar Vaga</span>
            </button>
          </div>

          <div className="bg-[#121212] border border-slate-800 rounded overflow-hidden shadow-xs">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#0c0c0c] border-b border-slate-800 font-bold text-slate-400 uppercase tracking-wider">
                  <tr>
                    <th className="p-4">Cargo / Empresa</th>
                    <th className="p-4">Localização</th>
                    <th className="p-4">Salário / Regime</th>
                    <th className="p-4">Taxa PIX</th>
                    <th className="p-4">Visualizações</th>
                    <th className="p-4 text-right">Ações</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-850 text-slate-300 font-medium">
                  {jobs.map((job) => (
                    <tr key={job.id} className="hover:bg-[#1a1a1a]/55">
                      <td className="p-4">
                        <span className="font-bold text-white text-xs sm:text-sm block font-display">{job.title}</span>
                        <span className="text-[10px] text-slate-500">{job.company}</span>
                      </td>
                      <td className="p-4">
                        <span className="text-slate-300">{job.city} - {job.state}</span>
                      </td>
                      <td className="p-4">
                        <span className="block text-emerald-400 font-bold font-mono">{job.salary}</span>
                        <span className="text-[9px] font-bold uppercase tracking-wider text-emerald-400 bg-emerald-500/10 border border-emerald-500/15 px-1.5 py-0.5 rounded">
                          {job.contractType}
                        </span>
                      </td>
                      <td className="p-4 font-bold text-slate-200 font-mono">
                        R$ {job.applicationFee.toFixed(2).replace('.', ',')}
                      </td>
                      <td className="p-4 font-mono font-bold text-slate-500 pl-8">
                        {job.views}
                      </td>
                      <td className="p-4 text-right">
                        <div className="flex items-center justify-end space-x-1">
                          <button
                            onClick={() => handleOpenJobForm(job)}
                            className="p-1.5 bg-[#1e1e1e] border border-slate-800 text-slate-400 rounded hover:text-emerald-400 hover:border-emerald-500 cursor-pointer"
                            title="Editar"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleDeleteJob(job.id)}
                            className="p-1.5 bg-[#1e1e1e] border border-slate-800 text-slate-400 rounded hover:text-red-400 hover:border-red-500/30 cursor-pointer"
                            title="Excluir"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* VIEW: Job Form */}
      {activeTab === 'vagas' && showJobForm && (
        <div className="bg-[#121212] rounded p-6 border border-slate-800 shadow-xs space-y-6">
          <div className="flex justify-between items-center border-b border-slate-800 pb-4">
            <h2 className="text-base font-bold text-white font-display">
              {editingJobId ? 'Editar Detalhes da Vaga' : 'Criar Nova Vaga de Emprego'}
            </h2>
            <button
              onClick={() => setShowJobForm(false)}
              className="p-1.5 rounded text-slate-400 hover:bg-[#1e1e1e] hover:text-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <form onSubmit={handleSaveJob} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1">Título do Cargo *</label>
              <input
                type="text"
                required
                value={jobTitle}
                onChange={(e) => setJobTitle(e.target.value)}
                className="w-full px-3.5 py-2 rounded border border-slate-800 text-xs text-white focus:outline-hidden focus:border-emerald-500 bg-[#0c0c0c]"
                placeholder="Ex: Desenvolvedor Front-end"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1">Empresa Contratante *</label>
              <input
                type="text"
                required
                value={jobCompany}
                onChange={(e) => setJobCompany(e.target.value)}
                className="w-full px-3.5 py-2 rounded border border-slate-800 text-xs text-white focus:outline-hidden focus:border-emerald-500 bg-[#0c0c0c]"
                placeholder="Ex: Tech Solutions"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1">Cidade *</label>
              <input
                type="text"
                required
                value={jobCity}
                onChange={(e) => setJobCity(e.target.value)}
                className="w-full px-3.5 py-2 rounded border border-slate-800 text-xs text-white focus:outline-hidden focus:border-emerald-500 bg-[#0c0c0c]"
                placeholder="Ex: São Paulo"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1">Estado (UF) *</label>
              <input
                type="text"
                required
                maxLength={2}
                value={jobState}
                onChange={(e) => setJobState(e.target.value)}
                className="w-full px-3.5 py-2 rounded border border-slate-800 text-xs text-white focus:outline-hidden focus:border-emerald-500 bg-[#0c0c0c] uppercase"
                placeholder="Ex: SP"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1">Salário mensal *</label>
              <input
                type="text"
                required
                value={jobSalary}
                onChange={(e) => setJobSalary(e.target.value)}
                className="w-full px-3.5 py-2 rounded border border-slate-800 text-xs text-white focus:outline-hidden focus:border-emerald-500 bg-[#0c0c0c]"
                placeholder="Ex: R$ 5.500,00"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1">Regime de Contratação *</label>
              <select
                value={jobType}
                onChange={(e) => setJobType(e.target.value as any)}
                className="w-full px-3.5 py-2 rounded border border-slate-800 text-xs text-white focus:outline-hidden focus:border-emerald-500 bg-[#0c0c0c]"
              >
                <option value="CLT">CLT</option>
                <option value="PJ">PJ</option>
                <option value="Estágio">Estágio</option>
                <option value="Freelancer">Freelancer</option>
                <option value="Temporário">Temporário</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1">Taxa de Inscrição PIX (R$) *</label>
              <input
                type="number"
                step="0.01"
                required
                value={jobFee}
                onChange={(e) => setJobFee(Number(e.target.value))}
                className="w-full px-3.5 py-2 rounded border border-slate-800 text-xs text-white focus:outline-hidden focus:border-emerald-500 bg-[#0c0c0c]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1">Data de Encerramento *</label>
              <input
                type="date"
                required
                value={jobEndDate}
                onChange={(e) => setJobEndDate(e.target.value)}
                className="w-full px-3.5 py-2 rounded border border-slate-800 text-xs text-white focus:outline-hidden focus:border-emerald-500 bg-[#0c0c0c]"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-xs font-semibold text-slate-400 mb-1">Jornada de Trabalho</label>
              <input
                type="text"
                value={jobHours}
                onChange={(e) => setJobHours(e.target.value)}
                className="w-full px-3.5 py-2 rounded border border-slate-800 text-xs text-white focus:outline-hidden focus:border-emerald-500 bg-[#0c0c0c]"
                placeholder="Ex: Segunda a Sexta, das 8h às 17h"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs font-semibold text-slate-400 mb-1">Descrição Completa da Oportunidade *</label>
              <textarea
                required
                rows={4}
                value={jobDesc}
                onChange={(e) => setJobDesc(e.target.value)}
                className="w-full p-3.5 rounded border border-slate-800 text-xs text-white focus:outline-hidden focus:border-emerald-500 bg-[#0c0c0c] font-medium"
                placeholder="Descreva detalhadamente o escopo do cargo..."
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs font-semibold text-slate-400 mb-1">Requisitos (Um por linha) *</label>
              <textarea
                required
                rows={3}
                value={jobReqs}
                onChange={(e) => setJobReqs(e.target.value)}
                className="w-full p-3.5 rounded border border-slate-800 text-xs text-white focus:outline-hidden focus:border-emerald-500 bg-[#0c0c0c] font-medium"
                placeholder="Ex: Superior completo&#10;Figma intermediário&#10;Excel avançado"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs font-semibold text-slate-400 mb-1">Benefícios (Um por linha) *</label>
              <textarea
                required
                rows={3}
                value={jobBens}
                onChange={(e) => setJobBens(e.target.value)}
                className="w-full p-3.5 rounded border border-slate-800 text-xs text-white focus:outline-hidden focus:border-emerald-500 bg-[#0c0c0c] font-medium"
                placeholder="Ex: Plano de saúde 100%&#10;Vale Refeição de R$ 35/dia"
              />
            </div>

            <div className="md:col-span-2 pt-4 border-t border-slate-850 flex items-center justify-end space-x-2">
              <button
                type="button"
                onClick={() => setShowJobForm(false)}
                className="px-4 py-2 border border-slate-800 hover:bg-[#1a1a1a] text-slate-300 font-bold text-xs rounded transition-colors"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded transition-colors"
              >
                Salvar Vaga
              </button>
            </div>
          </form>
        </div>
      )}

      {/* VIEW: Blog Tab */}
      {activeTab === 'blog' && !showBlogForm && (
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-base font-bold text-white font-display">Artigos Publicados ({posts.length})</h2>
            <button
              onClick={() => handleOpenBlogForm()}
              className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs py-2 px-3.5 rounded cursor-pointer flex items-center space-x-1.5 transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>Criar Publicação</span>
            </button>
          </div>

          <div className="bg-[#121212] border border-slate-800 rounded overflow-hidden shadow-xs">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#0c0c0c] border-b border-slate-800 font-bold text-slate-400 uppercase tracking-wider">
                  <tr>
                    <th className="p-4">Capa / Título</th>
                    <th className="p-4">Categoria</th>
                    <th className="p-4">Data de Publicação</th>
                    <th className="p-4 text-right">Ações</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-850 text-slate-300 font-medium">
                  {posts.map((post) => (
                    <tr key={post.id} className="hover:bg-[#1a1a1a]/55">
                      <td className="p-4 flex items-center space-x-3">
                        <img
                          src={post.image}
                          alt={post.title}
                          className="w-10 h-10 rounded object-cover shrink-0 opacity-80"
                        />
                        <span className="font-bold text-white text-xs sm:text-sm line-clamp-1">{post.title}</span>
                      </td>
                      <td className="p-4">
                        <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/15 px-2 py-0.5 rounded uppercase tracking-wider">
                          {post.category}
                        </span>
                      </td>
                      <td className="p-4 text-slate-350">
                        <span>{new Date(post.date).toLocaleDateString('pt-BR')}</span>
                      </td>
                      <td className="p-4 text-right">
                        <div className="flex items-center justify-end space-x-1">
                          <button
                            onClick={() => handleOpenBlogForm(post)}
                            className="p-1.5 bg-[#1e1e1e] border border-slate-800 text-slate-400 rounded hover:text-emerald-400 hover:border-emerald-500 cursor-pointer"
                            title="Editar"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleDeleteBlogPost(post.id)}
                            className="p-1.5 bg-[#1e1e1e] border border-slate-800 text-slate-400 rounded hover:text-red-400 hover:border-red-500/30 cursor-pointer"
                            title="Excluir"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* VIEW: Blog Form */}
      {activeTab === 'blog' && showBlogForm && (
        <div className="bg-[#121212] rounded p-6 border border-slate-800 shadow-xs space-y-6">
          <div className="flex justify-between items-center border-b border-slate-800 pb-4">
            <h2 className="text-base font-bold text-white font-display">
              {editingPostId ? 'Editar Detalhes do Artigo' : 'Nova Publicação de Conteúdo'}
            </h2>
            <button
              onClick={() => setShowBlogForm(false)}
              className="p-1.5 rounded text-slate-400 hover:bg-[#1e1e1e] hover:text-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <form onSubmit={handleSaveBlogPost} className="grid grid-cols-1 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1">Título do Artigo *</label>
              <input
                type="text"
                required
                value={postTitle}
                onChange={(e) => setPostTitle(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded border border-slate-800 text-xs text-white focus:outline-hidden focus:border-emerald-500 bg-[#0c0c0c]"
                placeholder="Ex: Como se destacar no LinkedIn em 2026"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-400 mb-1">URL da Imagem de Capa *</label>
                <input
                  type="text"
                  required
                  value={postImage}
                  onChange={(e) => setPostImage(e.target.value)}
                  className="w-full px-3.5 py-2 rounded border border-slate-800 text-xs text-white focus:outline-hidden focus:border-emerald-500 bg-[#0c0c0c]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">Categoria *</label>
                <select
                  value={postCategory}
                  onChange={(e) => setPostCategory(e.target.value as any)}
                  className="w-full px-3.5 py-2 rounded border border-slate-800 text-xs text-white focus:outline-hidden focus:border-emerald-500 bg-[#0c0c0c]"
                >
                  <option value="Notícias">Notícias de Emprego</option>
                  <option value="Processos Seletivos">Processos Seletivos</option>
                  <option value="Concursos">Concursos Públicos</option>
                  <option value="Cursos">Cursos Profissionalizantes</option>
                  <option value="Estágio">Oportunidades de Estágio</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1">Data da Publicação</label>
              <input
                type="date"
                required
                value={postDate}
                onChange={(e) => setPostDate(e.target.value)}
                className="w-full px-3.5 py-2 rounded border border-slate-800 text-xs text-white focus:outline-hidden focus:border-emerald-500 bg-[#0c0c0c]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1">Texto Completo do Artigo * (Use duplo Enter para parágrafos)</label>
              <textarea
                required
                rows={10}
                value={postContent}
                onChange={(e) => setPostContent(e.target.value)}
                className="w-full p-3.5 rounded border border-slate-800 text-xs text-white focus:outline-hidden focus:border-emerald-500 bg-[#0c0c0c] font-medium leading-relaxed"
                placeholder="Escreva todo o conteúdo aqui..."
              />
            </div>

            <div className="pt-4 border-t border-slate-850 flex items-center justify-end space-x-2">
              <button
                type="button"
                onClick={() => setShowBlogForm(false)}
                className="px-4 py-2 border border-slate-800 hover:bg-[#1a1a1a] text-slate-300 font-bold text-xs rounded"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded transition-colors"
              >
                Salvar Publicação
              </button>
            </div>
          </form>
        </div>
      )}

      {/* VIEW: Applications Pipeline */}
      {activeTab === 'candidaturas' && (
        <div className="space-y-4 animate-fade-in">
          <h2 className="text-base font-bold text-white font-display">Candidaturas Ativas ({applications.length})</h2>

          <div className="bg-[#121212] border border-slate-800 rounded overflow-hidden shadow-xs">
            {applications.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#0c0c0c] border-b border-slate-850 font-bold text-slate-400 uppercase tracking-wider">
                    <tr>
                      <th className="p-4">Candidato / E-mail</th>
                      <th className="p-4">Vaga Alvo</th>
                      <th className="p-4">Cidade / Telefone</th>
                      <th className="p-4">Documento / Currículo</th>
                      <th className="p-4">Pagamento PIX</th>
                      <th className="p-4 text-right">Ações</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-850 text-slate-300 font-medium">
                    {applications.map((app) => (
                      <tr key={app.id} className="hover:bg-[#1a1a1a]/55">
                        <td className="p-4">
                          <span className="font-bold text-white text-xs sm:text-sm block">{app.candidateName}</span>
                          <span className="text-[10px] text-slate-500">{app.candidateEmail}</span>
                        </td>
                        <td className="p-4">
                          <span className="font-bold text-slate-200 block max-w-xs truncate">{app.jobTitle}</span>
                          <span className="text-[10px] text-slate-500">{app.jobCompany}</span>
                        </td>
                        <td className="p-4">
                          <span className="block text-slate-200">{app.candidateCity} - {app.candidateState}</span>
                          <span className="text-[10px] text-slate-550 font-mono">{app.candidatePhone}</span>
                        </td>
                        <td className="p-4">
                          <span className="block font-mono text-[10px] text-slate-500 font-semibold">{app.candidateCpf}</span>
                          <span className="text-[10px] text-emerald-400 font-semibold underline block max-w-[120px] truncate" title={app.cvFileName}>
                            📄 {app.cvFileName}
                          </span>
                        </td>
                        <td className="p-4">
                          <button
                            onClick={() => handleToggleAppStatus(app.id)}
                            className={`px-2.5 py-1 text-[10px] font-bold rounded uppercase tracking-wider cursor-pointer border ${
                              app.status === 'Pago'
                                ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                                : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                            }`}
                          >
                            {app.status === 'Pago' ? 'Pago (Liquidado)' : 'Pendente'}
                          </button>
                        </td>
                        <td className="p-4 text-right">
                          <button
                            onClick={() => handleDeleteApplication(app.id)}
                            className="p-1.5 bg-[#1e1e1e] border border-slate-800 text-slate-400 rounded hover:text-red-400 hover:border-red-500/30 cursor-pointer"
                            title="Remover Candidatura"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="p-12 text-center text-slate-500 text-xs">
                Nenhuma candidatura registrada por candidatos via PIX no momento.
              </div>
            )}
          </div>
        </div>
      )}

      {/* VIEW: Settings Tab */}
      {activeTab === 'config' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Custom stats config */}
          <div className="bg-[#121212] p-6 rounded border border-slate-800/80 shadow-xs space-y-4">
            <h3 className="font-bold text-white text-sm font-display">Ajustar Números do Portal (Estatísticas)</h3>
            <p className="text-slate-400 text-xs leading-normal">
              Ajuste as métricas de impacto que são exibidas na página principal do site para manter o portal atrativo para novos parceiros de contratação.
            </p>

            <form onSubmit={handleSaveStatsConfig} className="space-y-4 pt-2">
              <div>
                <label className="block text-xs font-semibold text-slate-450 mb-1">Vagas de Emprego Divulgadas (Total)</label>
                <input
                  type="number"
                  required
                  value={customTotalJobs}
                  onChange={(e) => setCustomTotalJobs(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded border border-slate-800 text-xs text-white focus:outline-hidden focus:border-emerald-500 bg-[#0c0c0c]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-450 mb-1">Empresas Parceiras (Impacto)</label>
                <input
                  type="number"
                  required
                  value={customTotalCompanies}
                  onChange={(e) => setCustomTotalCompanies(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded border border-slate-800 text-xs text-white focus:outline-hidden focus:border-emerald-500 bg-[#0c0c0c]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-450 mb-1">Candidatos Inscritos Totais</label>
                <input
                  type="number"
                  required
                  value={customTotalCandidates}
                  onChange={(e) => setCustomTotalCandidates(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded border border-slate-800 text-xs text-white focus:outline-hidden focus:border-emerald-500 bg-[#0c0c0c]"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-2.5 px-4 rounded text-xs transition-colors cursor-pointer"
              >
                Atualizar Estatísticas
              </button>
            </form>
          </div>

          {/* Secure details card */}
          <div className="bg-[#121212] p-6 rounded border border-slate-800/80 space-y-4">
            <h3 className="font-bold text-white text-sm font-display">Integração PixGG Futura</h3>
            <div className="bg-emerald-500/10 border border-emerald-500/15 rounded p-4 flex items-start space-x-3">
              <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
              <div className="text-xs text-slate-300 space-y-2">
                <p className="font-bold text-emerald-405">Status da API PixGG: PREPARADA</p>
                <p className="leading-relaxed">As funções JavaScript para o callback instantâneo da PixGG foram comentadas e estruturadas nas pastas de código, permitindo que você conecte o gateway de recebimento de forma segura em ambiente de produção.</p>
                <pre className="text-slate-300 bg-black/50 p-2.5 border border-slate-850 rounded text-[9px] font-mono leading-normal overflow-x-auto whitespace-pre">
{`// Callback de pagamento PixGG
GET /api/pix-callback?id=transaction_id...`}
                </pre>
              </div>
            </div>

            <div className="text-xs text-slate-400 pt-2 space-y-1">
              <p className="font-bold text-slate-300">Dica de Desenvolvimento:</p>
              <p className="leading-relaxed">Os dados salvos no portal utilizam o armazenamento local seguro <code className="text-emerald-400 font-mono">localStorage</code> do navegador. Para restaurar os dados originais, basta limpar os dados do navegador ou clicar nas páginas de teste.</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

import React, { useState } from 'react';
import { Calendar, User, ChevronRight } from 'lucide-react';
import { BlogPost } from '../types';

interface BlogViewProps {
  posts: BlogPost[];
  onNavigate: (view: string, params?: any) => void;
}

export default function BlogView({ posts, onNavigate }: BlogViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'Todos os Artigos' },
    { id: 'Notícias', label: 'Notícias de Emprego' },
    { id: 'Processos Seletivos', label: 'Processos Seletivos' },
    { id: 'Concursos', label: 'Concursos Públicos' },
    { id: 'Cursos', label: 'Cursos e Formação' },
    { id: 'Estágio', label: 'Oportunidades de Estágio' },
  ];

  const filteredPosts = selectedCategory === 'all'
    ? posts
    : posts.filter(post => post.category === selectedCategory);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 animate-fade-in">
      
      {/* Blog header banner */}
      <div className="bg-gradient-to-br from-[#0c0c0c] via-[#080808] to-emerald-950/25 rounded p-8 sm:p-12 text-white relative overflow-hidden border border-slate-900">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-emerald-500 via-transparent to-transparent"></div>
        <div className="max-w-2xl relative z-10 space-y-3">
          <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest bg-emerald-500/10 px-3 py-1 rounded border border-emerald-500/15">
            Dicas & Tendências
          </span>
          <h1 className="text-2xl sm:text-4xl font-bold font-display tracking-tight leading-tight">
            Blog do Mercado de Trabalho
          </h1>
          <p className="text-slate-400 text-xs sm:text-sm leading-relaxed max-w-xl">
            Acompanhe análises, dicas de especialistas sobre entrevistas, roteiro de estudos para concursos federais, cursos profissionalizantes e tendências corporativas.
          </p>
        </div>
      </div>

      {/* Categories Horizontal Scroll */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-none border-b border-slate-900">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            className={`px-4 py-1.5 text-xs font-bold rounded transition-all shrink-0 cursor-pointer border ${
              selectedCategory === cat.id
                ? 'bg-emerald-600 text-white border-emerald-500 shadow-xs'
                : 'bg-[#121212] text-slate-400 border-slate-800 hover:bg-[#1a1a1a] hover:text-white'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Grid List */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {filteredPosts.length > 0 ? (
          filteredPosts.map((post) => {
            const formattedDate = new Date(post.date).toLocaleDateString('pt-BR');
            return (
              <article
                key={post.id}
                id={`blog-card-${post.id}`}
                onClick={() => onNavigate('blog-post', { postId: post.id })}
                className="bg-[#121212] border border-slate-800/80 hover:border-slate-700/80 rounded overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col h-full cursor-pointer group"
              >
                {/* Cover Image */}
                <div className="h-48 overflow-hidden bg-[#0c0c0c] relative border-b border-slate-850">
                  <img
                    src={post.image}
                    alt={post.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 opacity-80"
                  />
                  <span className="absolute top-3 left-3 text-[10px] font-bold text-emerald-400 bg-[#0c0c0c]/90 border border-emerald-500/15 px-2.5 py-0.5 rounded uppercase tracking-wider backdrop-blur-xs">
                    {post.category}
                  </span>
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center text-[10px] text-slate-500 font-semibold space-x-3">
                      <span className="flex items-center">
                        <Calendar className="w-3.5 h-3.5 mr-1" />
                        {formattedDate}
                      </span>
                      <span className="flex items-center">
                        <User className="w-3.5 h-3.5 mr-1" />
                        Redação VagasPIX
                      </span>
                    </div>

                    <h2 className="text-base font-bold text-white line-clamp-2 font-display group-hover:text-emerald-400 transition-colors">
                      {post.title}
                    </h2>

                    <p className="text-slate-400 text-xs line-clamp-3 leading-relaxed">
                      {post.content.replace(/[#*`_]/g, '')}
                    </p>
                  </div>

                  <div className="border-t border-slate-800/60 pt-4 flex justify-between items-center text-xs font-bold text-emerald-400 group-hover:text-emerald-350">
                    <span>Ler Artigo Completo</span>
                    <ChevronRight className="w-4 h-4 translate-x-0 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </article>
            );
          })
        ) : (
          <div className="col-span-3 bg-[#121212] rounded border border-slate-800 p-12 text-center text-slate-500">
            Nenhum artigo publicado nesta categoria no momento.
          </div>
        )}
      </div>
    </div>
  );
}

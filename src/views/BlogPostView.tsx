import React, { useState } from 'react';
import { ArrowLeft, Calendar, User, Share2, BookOpen, Clock } from 'lucide-react';
import { BlogPost } from '../types';

interface BlogPostViewProps {
  postId: string;
  posts: BlogPost[];
  onNavigate: (view: string, params?: any) => void;
}

export default function BlogPostView({ postId, posts, onNavigate }: BlogPostViewProps) {
  const [, setShared] = useState(false);

  const post = posts.find((p) => p.id === postId);

  if (!post) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center space-y-4">
        <h2 className="text-xl font-bold text-white font-display">Publicação não encontrada</h2>
        <p className="text-xs text-slate-400">O post solicitado pode ter sido excluído ou arquivado.</p>
        <button
          onClick={() => onNavigate('blog')}
          className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs py-2 px-4 rounded cursor-pointer transition-colors"
        >
          Voltar para o Blog
        </button>
      </div>
    );
  }

  const formattedDate = new Date(post.date).toLocaleDateString('pt-BR');

  // Suggest other 2 posts
  const recommendations = posts
    .filter((p) => p.id !== post.id)
    .slice(0, 2);

  // Social Sharing
  const shareText = encodeURIComponent(`Leitura recomendada: ${post.title}`);
  const shareUrl = encodeURIComponent(window.location.href);

  const handleShare = (platform: 'wa' | 'in' | 'fb') => {
    let url = '';
    if (platform === 'wa') url = `https://api.whatsapp.com/send?text=${shareText}%20${shareUrl}`;
    if (platform === 'in') url = `https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`;
    if (platform === 'fb') url = `https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`;
    
    window.open(url, '_blank');
    setShared(true);
    setTimeout(() => setShared(false), 2000);
  };

  // Convert markdown-like syntax to beautiful styled HTML elements manually for safety
  const renderFormattedContent = (text: string) => {
    return text.split('\n\n').map((paragraph, idx) => {
      // Check if bullet point list
      if (paragraph.trim().startsWith('1.') || paragraph.trim().startsWith('-')) {
        const items = paragraph.split('\n');
        return (
          <ul key={idx} className="list-disc pl-5 my-4 space-y-2 text-xs sm:text-sm text-slate-300 leading-relaxed">
            {items.map((item, itemIdx) => {
              const cleanedItem = item.replace(/^\d+\.\s*|^\-\s*/, '');
              // Match bold sections **text**
              const parts = cleanedItem.split('**');
              return (
                <li key={itemIdx}>
                  {parts.map((part, partIdx) => 
                    partIdx % 2 === 1 ? <strong key={partIdx} className="text-emerald-400 font-bold">{part}</strong> : part
                  )}
                </li>
              );
            })}
          </ul>
        );
      }

      // Standard paragraph, parsing **bold** tags
      const parts = paragraph.split('**');
      return (
        <p key={idx} className="text-xs sm:text-sm text-slate-300 leading-relaxed my-3.5">
          {parts.map((part, partIdx) => 
            partIdx % 2 === 1 ? <strong key={partIdx} className="text-emerald-400 font-bold">{part}</strong> : part
          )}
        </p>
      );
    });
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 animate-fade-in">
      {/* Back button */}
      <button
        onClick={() => onNavigate('blog')}
        className="flex items-center space-x-1.5 text-slate-450 hover:text-white transition-colors font-bold text-xs cursor-pointer w-fit"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Voltar para o Blog</span>
      </button>

      {/* Main post layout */}
      <article className="bg-[#121212] rounded overflow-hidden border border-slate-800/80 shadow-xs">
        {/* Cover image */}
        <div className="h-64 sm:h-96 w-full relative border-b border-slate-850">
          <img
            src={post.image}
            alt={post.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-85"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-transparent to-transparent"></div>
          <span className="absolute bottom-6 left-6 text-[10px] font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/15 px-3 py-0.5 rounded uppercase tracking-widest shadow-sm">
            {post.category}
          </span>
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-10 space-y-6">
          <div className="space-y-3 border-b border-slate-800/60 pb-5">
            <h1 className="text-xl sm:text-3xl font-bold text-white font-display leading-tight">
              {post.title}
            </h1>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-500 font-semibold">
              <span className="flex items-center">
                <Calendar className="w-4 h-4 mr-1 text-slate-600" />
                {formattedDate}
              </span>
              <span className="flex items-center">
                <User className="w-4 h-4 mr-1 text-slate-600" />
                Redação VagasPIX
              </span>
              <span className="flex items-center">
                <Clock className="w-4 h-4 mr-1 text-slate-600" />
                Leitura de 4 min
              </span>
            </div>
          </div>

          {/* Formatted Content */}
          <div className="prose prose-invert max-w-none">
            {renderFormattedContent(post.content)}
          </div>

          {/* Sharing Widget */}
          <div className="border-t border-slate-800/60 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center">
              <Share2 className="w-4.5 h-4.5 mr-2 text-slate-650" /> Recomende aos amigos:
            </span>
            <div className="flex items-center space-x-2">
              <button
                onClick={() => handleShare('wa')}
                className="px-3.5 py-1.5 bg-emerald-500/10 border border-emerald-500/15 text-emerald-450 hover:bg-emerald-500/20 font-bold text-xs rounded transition-colors cursor-pointer"
              >
                WhatsApp
              </button>
              <button
                onClick={() => handleShare('in')}
                className="px-3.5 py-1.5 bg-emerald-500/10 border border-emerald-500/15 text-emerald-450 hover:bg-emerald-500/20 font-bold text-xs rounded transition-colors cursor-pointer"
              >
                LinkedIn
              </button>
              <button
                onClick={() => handleShare('fb')}
                className="px-3.5 py-1.5 bg-[#2d2d2d] hover:bg-[#3d3d3d] text-slate-300 font-bold text-xs rounded transition-colors cursor-pointer"
              >
                Facebook
              </button>
            </div>
          </div>
        </div>
      </article>

      {/* Recommended reads section */}
      {recommendations.length > 0 && (
        <section className="space-y-4">
          <h3 className="font-bold text-white text-base font-display flex items-center space-x-1.5">
            <BookOpen className="w-5 h-5 text-emerald-400" />
            <span>Recomendado para Você</span>
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {recommendations.map((rec) => (
              <div
                key={rec.id}
                onClick={() => onNavigate('blog-post', { postId: rec.id })}
                className="bg-[#121212] p-4 rounded border border-slate-800/80 hover:border-slate-750/80 transition-all cursor-pointer flex space-x-4 group"
              >
                <img
                  src={rec.image}
                  alt={rec.title}
                  className="w-20 h-20 rounded object-cover shrink-0 opacity-80"
                />
                <div className="space-y-1.5 flex-1 min-w-0">
                  <span className="text-[9px] font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/15 px-2 py-0.5 rounded uppercase tracking-wider">
                    {rec.category}
                  </span>
                  <h4 className="font-bold text-white text-xs sm:text-sm line-clamp-2 font-display leading-snug group-hover:text-emerald-400 transition-colors">
                    {rec.title}
                  </h4>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

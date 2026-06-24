import React, { useState, useEffect } from 'react';
import { INITIAL_JOBS, INITIAL_BLOG } from './data/initialData';
import { Job, BlogPost, Application, AppStats } from './types';

// Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Views
import HomeView from './views/HomeView';
import JobsView from './views/JobsView';
import JobDetailsView from './views/JobDetailsView';
import BlogView from './views/BlogView';
import BlogPostView from './views/BlogPostView';
import AdminView from './views/AdminView';
import { SobreView, ContatoView, PoliticasView, TermosView } from './views/StaticViews';

// Lucide icon
import { Bell, X, ShieldAlert } from 'lucide-react';

export default function App() {
  // --- Persistent States (LocalStorage) ---
  const [jobs, setJobs] = useState<Job[]>(() => {
    const saved = localStorage.getItem('vagas_db_jobs');
    return saved ? JSON.parse(saved) : INITIAL_JOBS;
  });

  const [posts, setPosts] = useState<BlogPost[]>(() => {
    const saved = localStorage.getItem('vagas_db_posts');
    return saved ? JSON.parse(saved) : INITIAL_BLOG;
  });

  const [applications, setApplications] = useState<Application[]>(() => {
    const saved = localStorage.getItem('vagas_db_applications');
    return saved ? JSON.parse(saved) : [];
  });

  const [favorites, setFavorites] = useState<string[]>(() => {
    const saved = localStorage.getItem('vagas_db_favorites');
    return saved ? JSON.parse(saved) : [];
  });

  const [stats, setStats] = useState<AppStats>(() => {
    const saved = localStorage.getItem('vagas_db_stats');
    if (saved) return JSON.parse(saved);
    // Dynamic calculation fallback
    const uniqueCompanies = new Set(INITIAL_JOBS.map(j => j.company)).size;
    return {
      totalJobs: INITIAL_JOBS.length + 15,
      totalCompanies: uniqueCompanies + 8,
      totalCandidates: 3420
    };
  });

  // --- Router State ---
  const [currentView, setCurrentView] = useState<string>('home');
  const [viewParams, setViewParams] = useState<any>({});

  // --- Dynamic Notification Toast ---
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'info' | 'error' } | null>(null);

  // Sync to LocalStorage
  useEffect(() => {
    localStorage.setItem('vagas_db_jobs', JSON.stringify(jobs));
  }, [jobs]);

  useEffect(() => {
    localStorage.setItem('vagas_db_posts', JSON.stringify(posts));
  }, [posts]);

  useEffect(() => {
    localStorage.setItem('vagas_db_applications', JSON.stringify(applications));
  }, [applications]);

  useEffect(() => {
    localStorage.setItem('vagas_db_favorites', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem('vagas_db_stats', JSON.stringify(stats));
  }, [stats]);

  // Sync state from background Firebase sync events
  useEffect(() => {
    const handleFirebaseSync = () => {
      const savedJobs = localStorage.getItem('vagas_db_jobs');
      if (savedJobs) setJobs(JSON.parse(savedJobs));
      const savedPosts = localStorage.getItem('vagas_db_posts');
      if (savedPosts) setPosts(JSON.parse(savedPosts));
      const savedApps = localStorage.getItem('vagas_db_applications');
      if (savedApps) setApplications(JSON.parse(savedApps));
      const savedStats = localStorage.getItem('vagas_db_stats');
      if (savedStats) setStats(JSON.parse(savedStats));
    };

    window.addEventListener('firebase-data-loaded', handleFirebaseSync);
    window.addEventListener('storage', handleFirebaseSync);
    return () => {
      window.removeEventListener('firebase-data-loaded', handleFirebaseSync);
      window.removeEventListener('storage', handleFirebaseSync);
    };
  }, []);

  // --- Router & Hash Synchronization ---
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash || '#home';
      
      // Parse hash routes
      if (hash === '#home') {
        setCurrentView('home');
        setViewParams({});
      } else if (hash === '#vagas') {
        setCurrentView('vagas');
        setViewParams({});
      } else if (hash.startsWith('#vagas?')) {
        setCurrentView('vagas');
        // Simple search query parsing
        const params = new URLSearchParams(hash.substring(7));
        setViewParams({
          query: params.get('query') || '',
          location: params.get('location') || '',
          filterFavorites: params.get('filterFavorites') === 'true'
        });
      } else if (hash.startsWith('#vaga/')) {
        const jobId = hash.split('/')[1];
        setCurrentView('vaga-detalhes');
        setViewParams({ jobId });
      } else if (hash === '#blog') {
        setCurrentView('blog');
        setViewParams({});
      } else if (hash.startsWith('#blog/')) {
        const postId = hash.split('/')[1];
        setCurrentView('blog-post');
        setViewParams({ postId });
      } else if (hash === '#admin') {
        setCurrentView('admin');
        setViewParams({});
      } else if (hash === '#sobre') {
        setCurrentView('sobre');
        setViewParams({});
      } else if (hash === '#contato') {
        setCurrentView('contato');
        setViewParams({});
      } else if (hash === '#politicas') {
        setCurrentView('politicas');
        setViewParams({});
      } else if (hash === '#termos') {
        setCurrentView('termos');
        setViewParams({});
      } else {
        setCurrentView('home');
        setViewParams({});
      }
      
      // Scroll to top on navigation
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    // Initialize routing on first load
    handleHashChange();

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Custom function to navigate and update the browser hash
  const navigate = (view: string, params: any = {}) => {
    let hash = `#${view}`;
    
    if (view === 'vaga-detalhes' && params.jobId) {
      hash = `#vaga/${params.jobId}`;
    } else if (view === 'blog-post' && params.postId) {
      hash = `#blog/${params.postId}`;
    } else if (view === 'vagas' && (params.query || params.location || params.filterFavorites)) {
      const qParams = new URLSearchParams();
      if (params.query) qParams.set('query', params.query);
      if (params.location) qParams.set('location', params.location);
      if (params.filterFavorites) qParams.set('filterFavorites', 'true');
      hash = `#vagas?${qParams.toString()}`;
    }

    window.location.hash = hash;
  };

  // --- Interactions / Business Logic ---
  const handleToggleFavorite = (id: string) => {
    const isFav = favorites.includes(id);
    let updated: string[];
    if (isFav) {
      updated = favorites.filter(favId => favId !== id);
      showToast('Vaga removida dos seus salvos.', 'info');
    } else {
      updated = [...favorites, id];
      showToast('Vaga salva com sucesso!', 'success');
    }
    setFavorites(updated);
  };

  const handleIncrementViews = (id: string) => {
    setJobs(prevJobs =>
      prevJobs.map(job => (job.id === id ? { ...job, views: job.views + 1 } : job))
    );
  };

  const handleAddApplication = (newApp: Application) => {
    setApplications(prev => [newApp, ...prev]);
    // Increment statistical application counts automatically to look live
    setStats(prev => ({
      ...prev,
      totalCandidates: prev.totalCandidates + 1
    }));
    showToast('Inscrição confirmada e enviada para triagem do RH!', 'success');
  };

  const showToast = (message: string, type: 'success' | 'info' | 'error') => {
    setToast({ message, type });
    // Clear toast after 4 seconds
    setTimeout(() => {
      setToast(null);
    }, 4000);
  };

  return (
    <div className="min-h-screen bg-[#080808] text-slate-100 flex flex-col justify-between font-sans">
      
      {/* Dynamic Toast Notifications */}
      {toast && (
        <div className="fixed top-20 right-4 z-50 max-w-sm w-full bg-[#121212]/95 border border-slate-800/80 rounded-xl shadow-2xl p-4 flex items-start space-x-3 animate-slide-in backdrop-blur-md">
          <div className={`p-1.5 rounded shrink-0 ${
            toast.type === 'success' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 
            toast.type === 'error' ? 'bg-red-500/10 text-red-400 border border-red-500/20' : 'bg-slate-800 text-slate-300'
          }`}>
            <Bell className="w-4 h-4" />
          </div>
          <div className="flex-1 text-xs text-slate-300 font-bold leading-normal pt-0.5">
            {toast.message}
          </div>
          <button onClick={() => { setToast(null); }} className="p-1 rounded text-slate-500 hover:bg-slate-800 hover:text-slate-300 cursor-pointer transition-colors">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Corporate Header */}
      <Navbar
        currentView={currentView}
        onNavigate={navigate}
        favoritesCount={favorites.length}
      />

      {/* Main viewport panel */}
      <main className="flex-1">
        {currentView === 'home' && (
          <HomeView
            jobs={jobs}
            stats={stats}
            onNavigate={navigate}
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
          />
        )}

        {currentView === 'vagas' && (
          <JobsView
            jobs={jobs}
            onNavigate={navigate}
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
            initialFilters={viewParams}
          />
        )}

        {currentView === 'vaga-detalhes' && (
          <JobDetailsView
            jobId={viewParams.jobId}
            jobs={jobs}
            onNavigate={navigate}
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
            onIncrementViews={handleIncrementViews}
            onAddApplication={handleAddApplication}
          />
        )}

        {currentView === 'blog' && (
          <BlogView
            posts={posts}
            onNavigate={navigate}
          />
        )}

        {currentView === 'blog-post' && (
          <BlogPostView
            postId={viewParams.postId}
            posts={posts}
            onNavigate={navigate}
          />
        )}

        {currentView === 'admin' && (
          <AdminView
            jobs={jobs}
            posts={posts}
            applications={applications}
            stats={stats}
            onUpdateJobs={setJobs}
            onUpdatePosts={setPosts}
            onUpdateApplications={setApplications}
            onUpdateStats={setStats}
          />
        )}

        {currentView === 'sobre' && <SobreView />}
        {currentView === 'contato' && <ContatoView />}
        {currentView === 'politicas' && <PoliticasView />}
        {currentView === 'termos' && <TermosView />}
      </main>

      {/* Corporate Footer */}
      <Footer onNavigate={navigate} />
    </div>
  );
}

import React, { useState } from 'react';
import { Briefcase, Menu, X, ShieldAlert, Heart, FileText, Info, Phone } from 'lucide-react';

interface NavbarProps {
  currentView: string;
  onNavigate: (view: string, params?: any) => void;
  favoritesCount: number;
}

export default function Navbar({ currentView, onNavigate, favoritesCount }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Início', icon: Briefcase },
    { id: 'vagas', label: 'Vagas', icon: Briefcase },
    { id: 'blog', label: 'Blog & Carreira', icon: FileText },
    { id: 'sobre', label: 'Sobre Nós', icon: Info },
    { id: 'contato', label: 'Contato', icon: Phone },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-[#121212]/90 border-b border-slate-800/80 backdrop-blur-md shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <button
              onClick={() => {
                onNavigate('home');
                setIsOpen(false);
              }}
              className="flex items-center space-x-2 cursor-pointer focus:outline-hidden group"
              id="nav-logo"
            >
              <div className="flex items-center justify-center w-8 h-8 bg-emerald-600 rounded text-white group-hover:bg-emerald-500 transition-colors shadow-xs">
                <Briefcase className="w-4.5 h-4.5" />
              </div>
              <span className="text-xl font-bold text-white tracking-tight font-display">
                Vagas<span className="text-emerald-500">PIX</span>
              </span>
            </button>
          </div>
 
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentView === item.id || (item.id === 'vagas' && currentView === 'vaga-detalhes');
              return (
                <button
                  key={item.id}
                  id={`nav-item-${item.id}`}
                  onClick={() => onNavigate(item.id)}
                  className={`flex items-center space-x-1 px-3 py-1.5 rounded text-sm font-medium transition-all cursor-pointer ${
                    isActive
                      ? 'text-emerald-400 bg-emerald-500/10 border border-emerald-500/15 font-semibold'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800/40'
                  }`}
                >
                  <span>{item.label}</span>
                </button>
              );
            })}
 
            <div className="h-5 w-[1px] bg-slate-800 mx-2"></div>
 
            {/* Favorites Icon */}
            <button
              id="nav-favorites-btn"
              onClick={() => onNavigate('vagas', { filterFavorites: true })}
              className="relative p-2 text-slate-400 hover:text-red-400 rounded hover:bg-slate-800/40 transition-colors cursor-pointer"
              title="Vagas Favoritas"
            >
              <Heart className={`w-4.5 h-4.5 ${favoritesCount > 0 ? 'fill-red-500 text-red-500' : ''}`} />
              {favoritesCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white ring-2 ring-[#121212] animate-pulse">
                  {favoritesCount}
                </span>
              )}
            </button>
 
            {/* Admin Portal CTA */}
            <button
              id="nav-admin-btn"
              onClick={() => onNavigate('admin')}
              className={`flex items-center space-x-1.5 ml-2 px-3 py-1.5 rounded text-xs font-semibold transition-all cursor-pointer border ${
                currentView === 'admin'
                  ? 'border-emerald-500 bg-emerald-600 text-white hover:bg-emerald-500'
                  : 'border-slate-800 text-slate-300 bg-[#121212] hover:bg-slate-800 hover:text-white'
              }`}
            >
              <ShieldAlert className="w-3.5 h-3.5" />
              <span>Painel Admin</span>
            </button>
          </div>
 
          {/* Mobile Menu Button */}
          <div className="flex items-center space-x-2 md:hidden">
            <button
              onClick={() => onNavigate('vagas', { filterFavorites: true })}
              className="relative p-2 text-slate-400 hover:text-red-400 rounded hover:bg-slate-800/40"
            >
              <Heart className={`w-5 h-5 ${favoritesCount > 0 ? 'fill-red-500 text-red-500' : ''}`} />
              {favoritesCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white ring-2 ring-[#121212]">
                  {favoritesCount}
                </span>
              )}
            </button>
            <button
              id="mobile-menu-toggle"
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded text-slate-400 hover:text-white hover:bg-slate-800/40 focus:outline-hidden cursor-pointer"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>
 
      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-[#121212] border-b border-slate-800/80 px-2 pt-2 pb-4 space-y-1">
          {navItems.map((item) => {
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                id={`mobile-nav-item-${item.id}`}
                onClick={() => {
                  onNavigate(item.id);
                  setIsOpen(false);
                }}
                className={`w-full text-left flex items-center space-x-2 px-4 py-3 rounded text-base font-medium transition-colors ${
                  isActive
                    ? 'text-emerald-400 bg-emerald-500/10 font-bold border border-emerald-500/10'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/40'
                }`}
              >
                <span>{item.label}</span>
              </button>
            );
          })}
          <div className="border-t border-slate-800 my-2 pt-2"></div>
          <button
            id="mobile-nav-admin"
            onClick={() => {
              onNavigate('admin');
              setIsOpen(false);
            }}
            className={`w-full text-left flex items-center space-x-2 px-4 py-3 rounded text-base font-semibold transition-colors ${
              currentView === 'admin'
                ? 'text-emerald-400 bg-emerald-500/10 border border-emerald-500/10'
                : 'text-slate-300 hover:text-white hover:bg-slate-800/40'
            }`}
          >
            <ShieldAlert className="w-5 h-5 text-emerald-500" />
            <span>Acesso Administrativo</span>
          </button>
        </div>
      )}
    </nav>
  );
}

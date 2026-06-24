import React from 'react';
import { Briefcase, CreditCard, ShieldCheck, Mail, Phone, MapPin } from 'lucide-react';

interface FooterProps {
  onNavigate: (view: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-[#0c0c0c] text-slate-400 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Column */}
          <div className="space-y-4 col-span-1 md:col-span-1">
            <div className="flex items-center space-x-2">
              <div className="flex items-center justify-center w-8 h-8 rounded bg-emerald-600 text-white">
                <Briefcase className="w-4 h-4" />
              </div>
              <span className="text-lg font-bold tracking-tight text-white font-display">
                Vagas<span className="text-emerald-500">PIX</span>
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              A maior e mais segura plataforma de recrutamento e divulgação com intermediação garantida via PIX. Transparência para empresas e praticidade para candidatos.
            </p>
            <div className="flex items-center space-x-2 bg-[#121212] border border-slate-800 p-2.5 rounded w-fit">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span className="text-[10px] text-slate-300 font-mono tracking-wider uppercase font-medium">PIX SEGURO BANCO CENTRAL</span>
            </div>
          </div>

          {/* Navigation Links */}
          <div>
            <h3 className="text-white font-bold text-sm tracking-wide uppercase mb-4 font-display">Plataforma</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button onClick={() => onNavigate('home')} className="hover:text-emerald-400 transition-colors cursor-pointer text-left">
                  Início
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('vagas')} className="hover:text-emerald-400 transition-colors cursor-pointer text-left">
                  Buscar Vagas
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('blog')} className="hover:text-emerald-400 transition-colors cursor-pointer text-left">
                  Blog de Carreira
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('admin')} className="hover:text-emerald-400 transition-colors cursor-pointer text-left text-slate-450">
                  Painel da Empresa
                </button>
              </li>
            </ul>
          </div>

          {/* Legal / Policies */}
          <div>
            <h3 className="text-white font-bold text-sm tracking-wide uppercase mb-4 font-display">Informações Legais</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button onClick={() => onNavigate('sobre')} className="hover:text-emerald-400 transition-colors cursor-pointer text-left">
                  Quem Somos
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('politicas')} className="hover:text-emerald-400 transition-colors cursor-pointer text-left">
                  Política de Privacidade
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('termos')} className="hover:text-emerald-400 transition-colors cursor-pointer text-left">
                  Termos de Uso
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('contato')} className="hover:text-emerald-400 transition-colors cursor-pointer text-left">
                  Canal de Ouvidoria
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="space-y-3">
            <h3 className="text-white font-bold text-sm tracking-wide uppercase mb-4 font-display">Contato & Suporte</h3>
            <div className="flex items-start space-x-2 text-sm text-slate-400">
              <Mail className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
              <span className="break-all text-slate-300">suporte@vagaspixtributaria.com.br</span>
            </div>
            <div className="flex items-center space-x-2 text-sm text-slate-400">
              <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
              <span className="text-slate-300">0800 591 0424</span>
            </div>
            <div className="flex items-start space-x-2 text-sm text-slate-400">
              <MapPin className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
              <span className="text-slate-300">Av. Paulista, 1000 - Bela Vista, São Paulo - SP</span>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-900 mt-10 pt-6 flex flex-col sm:flex-row justify-between items-center text-xs text-slate-500">
          <div>
            © {new Date().getFullYear()} VagasPIX Tecnologia S.A. CNPJ 34.892.124/0001-90. Todos os direitos reservados.
          </div>
          <div className="mt-4 sm:mt-0 flex items-center space-x-1.5 bg-[#121212] py-1.5 px-3 rounded border border-slate-800">
            <CreditCard className="w-3.5 h-3.5 text-emerald-400" />
            <span className="font-mono text-[10px] text-slate-400 font-semibold uppercase tracking-wider">PIX Liquidado Instantaneamente</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

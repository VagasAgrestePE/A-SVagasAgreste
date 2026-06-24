import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Check } from 'lucide-react';

export function SobreView() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10 animate-fade-in">
      <div className="text-center space-y-3">
        <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest bg-emerald-500/10 border border-emerald-500/15 px-2.5 py-0.5 rounded">Nossa História</span>
        <h1 className="text-3xl sm:text-4xl font-bold text-white font-display tracking-tight leading-tight">Quem Somos</h1>
        <p className="text-slate-400 text-sm max-w-xl mx-auto">Conectando talentos de excelência a grandes corporações através de processos ágeis, transparentes e seguros.</p>
      </div>

      <div className="bg-[#121212] rounded p-6 sm:p-10 border border-slate-800/80 shadow-xs space-y-6">
        <div className="space-y-4">
          <h2 className="text-lg font-bold text-white font-display">Uma Revolução no Recrutamento Brasileiro</h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Fundada em 2026, a <strong className="text-emerald-400 font-bold">VagasPIX</strong> nasceu com a missão de democratizar a recolocação profissional e reduzir drasticamente os custos operacionais de divulgação e triagem de currículos para pequenas, médias e grandes empresas brasileiras.
          </p>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Enquanto a maioria das plataformas de emprego cobra assinaturas mensais abusivas de candidatos em busca de emprego, nós inovamos com o modelo de <strong className="text-emerald-400 font-bold">taxa de intermediação única baseada em PIX</strong>. Isso garante que o candidato pague apenas o equivalente à análise individual do seu currículo para aquela vaga específica, com garantia contratual de reembolso integral em caso de cancelamento do anúncio de emprego.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-slate-800/60 text-center">
          <div className="space-y-1">
            <h3 className="font-bold text-emerald-400 text-lg font-display">Inovação</h3>
            <p className="text-[11px] text-slate-400">Pioneiros no modelo de taxa única via PIX.</p>
          </div>
          <div className="space-y-1 border-y sm:border-y-0 sm:border-x border-slate-800/60 py-4 sm:py-0">
            <h3 className="font-bold text-emerald-400 text-lg font-display">Segurança</h3>
            <p className="text-[11px] text-slate-400">Dados protegidos sob a LGPD e Banco Central.</p>
          </div>
          <div className="space-y-1">
            <h3 className="font-bold text-emerald-400 text-lg font-display">Velocidade</h3>
            <p className="text-[11px] text-slate-400">Envio prioritário do currículo ao RH parceiro.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ContatoView() {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [msg, setMsg] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10 animate-fade-in">
      <div className="text-center space-y-3">
        <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest bg-emerald-500/10 border border-emerald-500/15 px-2.5 py-0.5 rounded">Suporte Técnico</span>
        <h1 className="text-3xl sm:text-4xl font-bold text-white font-display tracking-tight leading-tight">Fale Conosco</h1>
        <p className="text-slate-400 text-sm max-w-xl mx-auto">Dúvidas sobre o PIX, sua candidatura ou quer anunciar suas vagas? Nossa equipe está pronta para responder.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
        {/* Contact details */}
        <div className="md:col-span-2 space-y-6">
          <div className="bg-[#121212] border border-slate-800 text-white rounded p-6 sm:p-8 space-y-6">
            <h3 className="font-bold text-base font-display">Canais Diretos</h3>

            <div className="space-y-4 text-xs sm:text-sm text-slate-300">
              <div className="flex items-start space-x-3">
                <Mail className="w-5 h-5 text-emerald-400 mt-0.5 shrink-0" />
                <div>
                  <p className="font-bold text-white text-xs">E-mail Corporativo</p>
                  <p className="text-slate-450 mt-0.5 break-all">suporte@vagaspixtributaria.com.br</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <Phone className="w-5 h-5 text-emerald-400 mt-0.5 shrink-0" />
                <div>
                  <p className="font-bold text-white text-xs">Telefone / WhatsApp</p>
                  <p className="text-slate-450 mt-0.5">0800 591 0424</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-emerald-400 mt-0.5 shrink-0" />
                <div>
                  <p className="font-bold text-white text-xs">Escritório Central</p>
                  <p className="text-slate-455 mt-0.5 leading-relaxed">Av. Paulista, 1000 - Bela Vista, São Paulo - SP</p>
                </div>
              </div>
            </div>

            <div className="border-t border-slate-850 pt-4 text-[10px] text-slate-500 font-mono">
              CNPJ: 34.892.124/0001-90
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="md:col-span-3 bg-[#121212] p-6 sm:p-8 rounded border border-slate-800 shadow-xs">
          {submitted ? (
            <div className="text-center py-10 space-y-4">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded bg-emerald-500/10 text-emerald-400">
                <Check className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-white text-lg font-display">Mensagem Enviada!</h3>
              <p className="text-slate-400 text-xs max-w-sm mx-auto">Obrigado por entrar em contato. Um de nossos especialistas em recolocação responderá ao seu e-mail em até 24 horas úteis.</p>
              <button
                onClick={() => { setSubmitted(false); setName(''); setEmail(''); setMsg(''); }}
                className="text-xs font-bold text-emerald-400 hover:underline cursor-pointer"
              >
                Enviar nova mensagem
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h3 className="font-bold text-white text-base font-display">Enviar Mensagem</h3>

              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">Seu Nome *</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3.5 py-2 rounded border border-slate-800 text-xs text-white focus:outline-hidden focus:border-emerald-500 bg-[#0c0c0c] font-medium"
                  placeholder="Nome completo"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">Seu E-mail *</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2 rounded border border-slate-800 text-xs text-white focus:outline-hidden focus:border-emerald-500 bg-[#0c0c0c] font-medium"
                  placeholder="exemplo@email.com"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">Mensagem ou Dúvida *</label>
                <textarea
                  required
                  rows={4}
                  value={msg}
                  onChange={(e) => setMsg(e.target.value)}
                  className="w-full p-3.5 rounded border border-slate-800 text-xs text-white focus:outline-hidden focus:border-emerald-500 bg-[#0c0c0c] font-medium leading-relaxed"
                  placeholder="Escreva sua mensagem detalhadamente aqui..."
                />
              </div>

              <button
                type="submit"
                className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-2.5 px-4 rounded text-xs transition-colors cursor-pointer flex items-center justify-center space-x-1.5"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Enviar Mensagem</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

export function PoliticasView() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10 animate-fade-in">
      <div className="text-center space-y-3">
        <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest bg-emerald-500/10 border border-emerald-500/15 px-2.5 py-0.5 rounded">Segurança de Dados</span>
        <h1 className="text-3xl sm:text-4xl font-bold text-white font-display tracking-tight leading-tight">Política de Privacidade</h1>
        <p className="text-slate-400 text-sm max-w-xl mx-auto">Entenda como coletamos, armazenamos e protegemos os seus dados sob a LGPD.</p>
      </div>

      <div className="bg-[#121212] rounded p-6 sm:p-10 border border-slate-800/80 shadow-xs space-y-6 text-xs sm:text-sm text-slate-300 leading-relaxed">
        <h2 className="text-base font-bold text-white font-display">1. Coleta de Informações Pessoais</h2>
        <p>
          Ao se inscrever para uma vaga em nosso portal, coletamos as informações essenciais fornecidas no formulário: seu nome completo, CPF, telefone de contato, endereço de e-mail, cidade, estado e o arquivo do seu currículo em PDF. Essas informações são estritamente necessárias para a intermediação e encaminhamento do seu perfil ao departamento de Recursos Humanos responsável pela vaga selecionada.
        </p>

        <h2 className="text-base font-bold text-white font-display">2. Uso das Informações</h2>
        <p>
          Seus dados são transmitidos exclusivamente à empresa anunciante da oportunidade para a qual você se inscreveu de forma ativa. Em hipótese alguma compartilhamos, vendemos ou alugamos seus dados pessoais a terceiros para fins de marketing, publicidade ou ofertas não relacionadas ao recrutamento solicitado.
        </p>

        <h2 className="text-base font-bold text-white font-display">3. Segurança Financeira e PIX</h2>
        <p>
          O processamento do pagamento das taxas de inscrição por PIX segue os rígidos protocolos de segurança regulamentados pelo Banco Central do Brasil. Não armazenamos informações bancárias, senhas ou dados confidenciais do seu aplicativo financeiro. O processamento é criptografado de ponta a ponta.
        </p>

        <h2 className="text-base font-bold text-white font-display">4. Direitos do Titular (LGPD)</h2>
        <p>
          Sob a Lei Geral de Proteção de Dados (LGPD), você tem o direito de solicitar a qualquer momento a confirmação de tratamento de seus dados, acesso completo, retificação de dados incorretos ou a exclusão definitiva de seus dados do nosso banco de dados. Para solicitações ligadas à privacidade, favor contatar suporte@vagaspixtributaria.com.br.
        </p>
      </div>
    </div>
  );
}

export function TermosView() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10 animate-fade-in">
      <div className="text-center space-y-3">
        <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest bg-emerald-500/10 border border-emerald-500/15 px-2.5 py-0.5 rounded">Contrato de Serviço</span>
        <h1 className="text-3xl sm:text-4xl font-bold text-white font-display tracking-tight leading-tight">Termos de Uso</h1>
        <p className="text-slate-400 text-sm max-w-xl mx-auto">Regras, responsabilidades e obrigações para candidatos e empresas em nossa plataforma.</p>
      </div>

      <div className="bg-[#121212] rounded p-6 sm:p-10 border border-slate-800/80 shadow-xs space-y-6 text-xs sm:text-sm text-slate-300 leading-relaxed">
        <h2 className="text-base font-bold text-white font-display">1. Aceitação dos Termos</h2>
        <p>
          Ao acessar e utilizar a plataforma VagasPIX, seja como candidato ou como empresa anunciante, você concorda em cumprir e estar vinculado às regras e diretrizes expressas nestes Termos de Uso. Caso não concorde com qualquer termo, solicitamos que interrompa imediatamente o uso do site.
        </p>

        <h2 className="text-base font-bold text-white font-display">2. Responsabilidade do Candidato</h2>
        <p>
          O candidato é o único e exclusivo responsável pela veracidade dos dados pessoais informados e pelo conteúdo anexado em seu currículo PDF. Fornecer informações fraudulentas, como CPF falso ou falsa experiência profissional, constitui infração grave e resultará na desclassificação sumária e exclusão permanente do portal.
        </p>

        <h2 className="text-base font-bold text-white font-display">3. Garantias e Política de Reembolso do PIX</h2>
        <p>
          A taxa de inscrição cobrada em determinadas vagas destina-se a custear os custos operacionais de intermediação de canais de triagem. A VagasPIX garante por contrato o reembolso integral do valor via PIX se a vaga for cancelada pela empresa anunciante antes de qualquer análise do currículo. O reembolso não será concedido caso o candidato desista espontaneamente da vaga ou não seja aprovado na triagem técnica ou entrevista.
        </p>

        <h2 className="text-base font-bold text-white font-display">4. Propriedade Intelectual</h2>
        <p>
          O design, código fonte, logotipos, layouts e publicações do blog presentes neste site são de propriedade exclusiva da VagasPIX Tecnologia S.A. É estritamente proibido copiar, reproduzir ou utilizar nossos materiais de marca comercial sem expressa autorização por escrito.
        </p>
      </div>
    </div>
  );
}

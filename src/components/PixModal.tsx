import React, { useState } from 'react';
import { X, Copy, Check, QrCode, ShieldCheck, CheckCircle2, FileUp, Sparkles, Loader2 } from 'lucide-react';
import { Job, Application } from '../types';

interface PixModalProps {
  job: Job;
  onClose: () => void;
  onSuccess: (application: Application) => void;
}

export default function PixModal({ job, onClose, onSuccess }: PixModalProps) {
  const [step, setStep] = useState<1 | 2 | 3>(1); // 1: Form, 2: PIX, 3: Success
  const [isLoading, setIsLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  // Form Fields
  const [name, setName] = useState('');
  const [cpf, setCpf] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [cvFile, setCvFile] = useState<File | null>(null);
  const [cvFileName, setCvFileName] = useState('');
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  // PIX details
  const pixKey = "vagaspix-pagamentos-ficticios@pixgg.com.br";
  
  // Format CPF (000.000.000-00)
  const formatCPF = (value: string) => {
    const raw = value.replace(/\D/g, '');
    let formatted = raw;
    if (raw.length > 3) formatted = raw.slice(0, 3) + '.' + raw.slice(3);
    if (raw.length > 6) formatted = formatted.slice(0, 7) + '.' + formatted.slice(7);
    if (raw.length > 9) formatted = formatted.slice(0, 11) + '-' + formatted.slice(11, 13);
    return formatted.slice(0, 14);
  };

  // Format Phone ((00) 00000-0000)
  const formatPhone = (value: string) => {
    const raw = value.replace(/\D/g, '');
    let formatted = raw;
    if (raw.length > 0) formatted = '(' + raw;
    if (raw.length > 2) formatted = formatted.slice(0, 3) + ') ' + formatted.slice(3);
    if (raw.length > 7) formatted = formatted.slice(0, 10) + '-' + formatted.slice(10, 14);
    return formatted.slice(0, 15);
  };

  const handleCpfChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCpf(formatCPF(e.target.value));
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPhone(formatPhone(e.target.value));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      if (file.type !== 'application/pdf') {
        alert('Por favor, selecione apenas arquivos PDF.');
        return;
      }
      setCvFile(file);
      setCvFileName(file.name);
    }
  };

  const validateForm = () => {
    const errors: Record<string, string> = {};
    if (!name.trim()) errors.name = 'Nome completo é obrigatório.';
    if (cpf.length < 14) errors.cpf = 'Informe um CPF válido (11 dígitos).';
    if (phone.length < 14) errors.phone = 'Informe um telefone válido.';
    if (!email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) errors.email = 'E-mail inválido.';
    if (!city.trim()) errors.city = 'Cidade é obrigatória.';
    if (!state.trim() || state.length !== 2) errors.state = 'Estado (UF) com 2 letras.';
    if (!cvFileName) errors.cv = 'Currículo em PDF é obrigatório.';

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmitForm = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsLoading(true);
    
    // Simulate API PixGG PIX generation
    setTimeout(() => {
      setIsLoading(false);
      setStep(2);
    }, 1200);
  };

  const handleCopyPix = () => {
    navigator.clipboard.writeText(pixKey);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleConfirmPaymentSimulated = () => {
    setIsLoading(true);

    // Simulate callback validation
    setTimeout(() => {
      setIsLoading(false);
      
      const newApp: Application = {
        id: 'app-' + Date.now(),
        jobId: job.id,
        jobTitle: job.title,
        jobCompany: job.company,
        candidateName: name,
        candidateCpf: cpf,
        candidatePhone: phone,
        candidateEmail: email,
        candidateCity: city,
        candidateState: state.toUpperCase(),
        cvFileName: cvFileName,
        status: 'Pago', // Marked as paid on PIX confirmation
        createdAt: new Date().toISOString().split('T')[0]
      };

      onSuccess(newApp);
      setStep(3);
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-fade-in">
      <div className="bg-[#121212] rounded shadow-2xl max-w-lg w-full max-h-[90vh] overflow-hidden flex flex-col border border-slate-800">
        
        {/* Header */}
        <div className="flex justify-between items-center px-6 py-4 bg-[#0c0c0c] border-b border-slate-850 shrink-0">
          <div>
            <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/15 px-2.5 py-0.5 rounded uppercase tracking-wider">
              Inscrição para Vaga
            </span>
            <h3 className="text-base font-bold text-white font-display mt-1 line-clamp-1">
              {job.title}
            </h3>
          </div>
          <button 
            onClick={onClose} 
            className="p-1.5 rounded text-slate-400 hover:bg-[#1e1e1e] hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-6 overflow-y-auto flex-1">
          {step === 1 && (
            <form onSubmit={handleSubmitForm} className="space-y-4">
              <div className="bg-emerald-500/10 border border-emerald-500/15 rounded p-4 flex items-start space-x-3">
                <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <div className="text-xs text-slate-300">
                  <p className="font-bold text-emerald-400 font-display">Processo Seletivo Seguro</p>
                  <p className="mt-0.5 leading-relaxed">Seus dados estão protegidos sob a LGPD. Esta inscrição requer o pagamento de uma pequena taxa administrativa de <strong className="text-emerald-400 font-bold font-mono">R$ {job.applicationFee.toFixed(2).replace('.', ',')}</strong> para intermediação e análise do currículo.</p>
                </div>
              </div>

              {/* Grid 2 Columns */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Nome Completo *</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3.5 py-2 rounded border border-slate-800 text-xs text-white focus:outline-hidden focus:border-emerald-500 bg-[#0c0c0c]"
                    placeholder="Seu nome completo"
                  />
                  {formErrors.name && <p className="text-[11px] text-red-400 mt-1">{formErrors.name}</p>}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">CPF *</label>
                  <input
                    type="text"
                    required
                    value={cpf}
                    onChange={handleCpfChange}
                    className="w-full px-3.5 py-2 rounded border border-slate-800 text-xs text-white focus:outline-hidden focus:border-emerald-500 bg-[#0c0c0c]"
                    placeholder="000.000.000-00"
                  />
                  {formErrors.cpf && <p className="text-[11px] text-red-400 mt-1">{formErrors.cpf}</p>}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Telefone *</label>
                  <input
                    type="text"
                    required
                    value={phone}
                    onChange={handlePhoneChange}
                    className="w-full px-3.5 py-2 rounded border border-slate-800 text-xs text-white focus:outline-hidden focus:border-emerald-500 bg-[#0c0c0c]"
                    placeholder="(00) 00000-0000"
                  />
                  {formErrors.phone && <p className="text-[11px] text-red-400 mt-1">{formErrors.phone}</p>}
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-400 mb-1">E-mail *</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3.5 py-2 rounded border border-slate-800 text-xs text-white focus:outline-hidden focus:border-emerald-500 bg-[#0c0c0c]"
                    placeholder="exemplo@email.com"
                  />
                  {formErrors.email && <p className="text-[11px] text-red-400 mt-1">{formErrors.email}</p>}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Cidade *</label>
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full px-3.5 py-2 rounded border border-slate-800 text-xs text-white focus:outline-hidden focus:border-emerald-500 bg-[#0c0c0c]"
                    placeholder="Ex: São Paulo"
                  />
                  {formErrors.city && <p className="text-[11px] text-red-400 mt-1">{formErrors.city}</p>}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Estado (UF) *</label>
                  <input
                    type="text"
                    required
                    maxLength={2}
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    className="w-full px-3.5 py-2 rounded border border-slate-800 text-xs text-white focus:outline-hidden focus:border-emerald-500 bg-[#0c0c0c] uppercase"
                    placeholder="Ex: SP"
                  />
                  {formErrors.state && <p className="text-[11px] text-red-400 mt-1">{formErrors.state}</p>}
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Currículo em PDF *</label>
                  <div className="relative border-2 border-dashed border-slate-800 hover:border-emerald-500 transition-colors rounded p-5 text-center bg-[#0c0c0c]">
                    <input
                      type="file"
                      accept="application/pdf"
                      onChange={handleFileChange}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    />
                    <FileUp className="w-8 h-8 text-slate-650 mx-auto mb-2" />
                    {cvFileName ? (
                      <span className="text-xs font-semibold text-emerald-400 block truncate max-w-xs mx-auto">
                        📄 {cvFileName}
                      </span>
                    ) : (
                      <>
                        <span className="text-xs font-bold text-slate-300 block">Arraste ou clique para enviar PDF</span>
                        <span className="text-[10px] text-slate-500 block mt-1">Apenas formato PDF (Máx. 5MB)</span>
                      </>
                    )}
                  </div>
                  {formErrors.cv && <p className="text-[11px] text-red-400 mt-1">{formErrors.cv}</p>}
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3 px-4 rounded text-xs transition-colors cursor-pointer flex items-center justify-center space-x-2"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Processando...</span>
                  </>
                ) : (
                  <span>Ir para o Pagamento</span>
                )}
              </button>
            </form>
          )}

          {step === 2 && (
            <div className="text-center space-y-5">
              <div className="bg-emerald-500/10 border border-emerald-500/15 rounded inline-flex items-center space-x-2 text-emerald-400 text-[11px] font-medium px-3 py-1.5">
                <Sparkles className="w-4 h-4 shrink-0 text-emerald-400" />
                <span>Escaneie o QR Code abaixo para efetivar a inscrição.</span>
              </div>

              {/* Price Tag */}
              <div className="bg-[#0c0c0c] rounded p-4 border border-slate-800">
                <p className="text-slate-500 text-[10px] font-semibold uppercase tracking-wider">Valor Cobrado</p>
                <p className="text-3xl font-bold text-white mt-1 font-display font-mono">
                  R$ {job.applicationFee.toFixed(2).replace('.', ',')}
                </p>
                <div className="mt-2 text-[10px] text-slate-400 font-medium">
                  Taxa de inscrição única para a vaga: <strong className="text-slate-300">{job.title}</strong>
                </div>
              </div>

              {/* Dynamic QR Code Mock SVG - Emerald Green as specified */}
              <div className="flex justify-center">
                <div className="p-4 bg-white border border-slate-200 rounded shadow-xs">
                  <svg className="w-44 h-44 text-emerald-500" viewBox="0 0 100 100">
                    <rect width="100" height="100" fill="white" />
                    {/* Fake QR outer bounds with #10b981 (emerald color) */}
                    <rect x="5" y="5" width="25" height="25" fill="#10b981" />
                    <rect x="8" y="8" width="19" height="19" fill="white" />
                    <rect x="11" y="11" width="13" height="13" fill="#10b981" />

                    <rect x="70" y="5" width="25" height="25" fill="#10b981" />
                    <rect x="73" y="8" width="19" height="19" fill="white" />
                    <rect x="76" y="11" width="13" height="13" fill="#10b981" />

                    <rect x="5" y="70" width="25" height="25" fill="#10b981" />
                    <rect x="8" y="73" width="19" height="19" fill="white" />
                    <rect x="11" y="76" width="13" height="13" fill="#10b981" />

                    {/* QR Code Random static matrices */}
                    <rect x="35" y="10" width="6" height="6" fill="#10b981" />
                    <rect x="45" y="5" width="12" height="6" fill="#10b981" />
                    <rect x="35" y="25" width="10" height="8" fill="#10b981" />
                    <rect x="50" y="20" width="6" height="12" fill="#10b981" />
                    
                    <rect x="10" y="35" width="15" height="4" fill="#10b981" />
                    <rect x="5" y="45" width="8" height="12" fill="#10b981" />
                    <rect x="20" y="50" width="12" height="6" fill="#10b981" />
                    
                    <rect x="75" y="35" width="18" height="6" fill="#10b981" />
                    <rect x="70" y="45" width="6" height="12" fill="#10b981" />
                    <rect x="85" y="50" width="8" height="8" fill="#10b981" />

                    <rect x="35" y="45" width="28" height="18" fill="#10b981" />
                    <rect x="38" y="48" width="22" height="12" fill="white" />
                    <rect x="44" y="52" width="10" height="4" fill="#10b981" />

                    <rect x="35" y="70" width="12" height="8" fill="#10b981" />
                    <rect x="55" y="70" width="12" height="14" fill="#10b981" />
                    <rect x="35" y="85" width="18" height="6" fill="#10b981" />
                    
                    <rect x="70" y="70" width="6" height="12" fill="#10b981" />
                    <rect x="82" y="75" width="12" height="6" fill="#10b981" />
                    <rect x="75" y="85" width="15" height="10" fill="#10b981" />
                  </svg>
                </div>
              </div>

              {/* Chave Copiar */}
              <div className="space-y-2">
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider">Chave Copie e Cole</label>
                <div className="flex items-center space-x-2 bg-[#0c0c0c] border border-slate-800 rounded p-2.5 max-w-sm mx-auto">
                  <span className="text-xs text-slate-300 truncate flex-1 text-left font-mono pl-1">
                    {pixKey}
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyPix}
                    className="p-1.5 bg-[#121212] border border-slate-800 text-slate-400 rounded hover:text-emerald-400 hover:border-emerald-500 transition-colors cursor-pointer"
                    title="Copiar Chave PIX"
                  >
                    {copied ? <Check className="w-4 h-4 text-emerald-450" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="border-t border-slate-800/60 my-4 pt-4 space-y-3">
                <button
                  onClick={handleConfirmPaymentSimulated}
                  disabled={isLoading}
                  className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3 px-4 rounded text-xs transition-colors cursor-pointer flex items-center justify-center space-x-2"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Validando Pagamento PIX...</span>
                    </>
                  ) : (
                    <>
                      <QrCode className="w-4 h-4" />
                      <span>Simular Confirmação do PIX</span>
                    </>
                  )}
                </button>
                <p className="text-[10px] text-slate-500 font-medium">
                  Ao clicar em simular, o sistema aprovará sua inscrição fictícia no banco de dados local.
                </p>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="text-center py-6 space-y-5">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-emerald-500/10 text-emerald-400 mb-2">
                <CheckCircle2 className="w-10 h-10 animate-bounce" />
              </div>
              <h3 className="text-xl font-bold text-white font-display">
                Inscrição Confirmada com Sucesso!
              </h3>
              <p className="text-xs text-slate-350 max-w-sm mx-auto leading-relaxed">
                Parabéns, <span className="font-bold text-white">{name}</span>! Sua candidatura para a vaga de <strong className="text-emerald-400">{job.title}</strong> foi registrada.
              </p>

              <div className="bg-[#0c0c0c] border border-slate-800 rounded p-4 text-left text-xs text-slate-300 max-w-sm mx-auto space-y-2">
                <div className="flex justify-between">
                  <span className="text-slate-500 font-medium">Candidato:</span>
                  <span className="font-semibold text-slate-200">{name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500 font-medium">CPF:</span>
                  <span className="font-semibold text-slate-200">{cpf}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500 font-medium">E-mail:</span>
                  <span className="font-semibold text-slate-200">{email}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500 font-medium">Valor Pago:</span>
                  <span className="font-bold text-emerald-455 font-mono">R$ {job.applicationFee.toFixed(2).replace('.', ',')}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500 font-medium">Status do PIX:</span>
                  <span className="font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-sm">APROVADO</span>
                </div>
              </div>

              <div className="pt-4 max-w-sm mx-auto">
                <button
                  onClick={onClose}
                  className="w-full bg-[#1e1e1e] hover:bg-[#2d2d2d] text-white font-bold py-3 px-4 rounded text-xs transition-colors cursor-pointer"
                >
                  Fechar Janela
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

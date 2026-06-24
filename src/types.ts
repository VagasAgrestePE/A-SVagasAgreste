export interface Job {
  id: string;
  title: string;
  company: string;
  city: string;
  state: string;
  salary: string;
  contractType: 'CLT' | 'PJ' | 'Estágio' | 'Freelancer' | 'Temporário';
  description: string;
  requirements: string[];
  benefits: string[];
  workHours: string;
  createdAt: string;
  endDate: string;
  applicationFee: number;
  views: number;
}

export interface BlogPost {
  id: string;
  title: string;
  image: string;
  content: string;
  category: 'Notícias' | 'Processos Seletivos' | 'Concursos' | 'Cursos' | 'Estágio';
  date: string;
}

export interface Application {
  id: string;
  jobId: string;
  jobTitle: string;
  jobCompany: string;
  candidateName: string;
  candidateCpf: string;
  candidatePhone: string;
  candidateEmail: string;
  candidateCity: string;
  candidateState: string;
  cvFileName: string;
  status: 'Pendente' | 'Aprovado' | 'Pago';
  createdAt: string;
}

export interface AppStats {
  totalJobs: number;
  totalCompanies: number;
  totalCandidates: number;
}

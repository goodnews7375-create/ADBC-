import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowRight, 
  Menu, 
  X, 
  ChevronRight, 
  Globe, 
  Zap, 
  ShieldCheck, 
  ShieldAlert,
  Target, 
  Key, 
  Eye, 
  Award,
  ArrowUpRight,
  Database,
  Users,
  BarChart3,
  Mail,
  Phone,
  MessageSquare,
  Lock,
  Plus,
  Package,
  Settings,
  LogOut,
  LayoutDashboard,
  ClipboardList,
  Store,
  Sparkles,
  Utensils,
  Clapperboard,
  Activity,
  History,
  Trash,
  Bird,
  TrendingUp
} from 'lucide-react';
// --- Types ---
interface Visitor {
  id: number;
  name: string;
  company: string;
  phone: string;
  email: string;
  industry: string;
  country: string;
  revenue: string;
  problem: string;
  product: string;
  grade: 'high' | 'mid' | 'new';
  date: string;
  diagnosis?: string;
}

interface Product {
  id: number;
  name: string;
  category: string;
  status: 'active' | 'draft' | 'under_review';
  price: string;
  stock: number;
}

// --- Components ---

const ManufacturerLogin = ({ onLogin, onBack }: { onLogin: () => void; onBack: () => void }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="min-h-screen flex items-center justify-center bg-slate-50 p-6"
    >
      <div className="bg-white w-full max-w-[440px] rounded-[48px] p-12 shadow-2xl relative overflow-hidden ring-1 ring-slate-100">
        <div className="absolute top-0 right-0 p-8 opacity-5">
          <Store className="w-32 h-32" />
        </div>
        <button onClick={onBack} className="mb-8 text-slate-400 hover:text-slate-900 flex items-center gap-2 text-xs font-black uppercase tracking-widest transition-colors">
          <Menu className="w-4 h-4 rotate-180" /> Back to Website
        </button>
        <div className="flex items-center gap-3 mb-10">
          <div className="w-12 h-12 bg-slate-900 rounded-2xl flex items-center justify-center text-white font-black text-2xl">A</div>
          <div>
            <h1 className="text-2xl font-black tracking-tight text-slate-800">Manufacturer <span className="text-brand-orange">Portal</span></h1>
            <p className="text-[10px] font-black tracking-[4px] uppercase text-slate-400">Global Supply Chain Access</p>
          </div>
        </div>
        <div className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 px-1">Access Email</label>
            <input type="email" placeholder="trade@adbc.global" className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 focus:ring-4 focus:ring-brand-orange/5 focus:border-brand-orange outline-none transition-all placeholder:text-slate-200" />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 px-1">Secure Password</label>
            <input type="password" placeholder="••••••••" className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 focus:ring-4 focus:ring-brand-orange/5 focus:border-brand-orange outline-none transition-all placeholder:text-slate-200" />
          </div>
          <button 
            onClick={onLogin}
            className="w-full bg-slate-900 hover:bg-black text-white py-5 rounded-[24px] font-black text-sm tracking-widest uppercase transition-all shadow-xl shadow-slate-900/10"
          >
            Authenticate Account →
          </button>
          <div className="text-center pt-4">
             <a href="#" className="text-[10px] font-black text-slate-300 hover:text-brand-orange uppercase tracking-widest transition-colors underline underline-offset-4 decoration-slate-100">Apply for Partnership</a>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const ManufacturerDashboard = ({ onLogout }: { onLogout: () => void }) => {
  const [products] = useState<Product[]>([
    { id: 1, name: 'Eco-Friendly Industrial Filter', category: 'Energy', status: 'active', price: '$1,200', stock: 42 },
    { id: 2, name: 'Precision CNC Component X-1', category: 'Machinery', status: 'under_review', price: '$850', stock: 12 },
    { id: 3, name: 'Vortex Cooling System v4', category: 'HVAC', status: 'draft', price: '$2,400', stock: 0 },
  ]);

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar */}
      <div className="w-20 md:w-64 bg-white border-r border-slate-200 flex flex-col p-6 relative z-10">
        <div className="flex items-center gap-3 mb-12">
          <div className="min-w-[40px] h-10 bg-slate-900 rounded-xl flex items-center justify-center text-white font-black text-xl">A</div>
          <span className="hidden md:block font-black text-slate-800 tracking-tight uppercase">ADBC Portal</span>
        </div>
        <nav className="flex-1 space-y-2">
          {[
            { n: 'Dashboard', i: LayoutDashboard, a: true },
            { n: 'Products', i: Package },
            { n: 'Leads', i: ClipboardList },
            { n: 'Settings', i: Settings },
          ].map((item) => (
            <button key={item.n} className={`w-full flex items-center gap-3 p-4 rounded-2xl transition-all ${item.a ? 'bg-slate-900 text-white shadow-lg shadow-slate-900/10' : 'text-slate-400 hover:bg-slate-50 hover:text-slate-900'}`}>
              <item.i className="w-5 h-5 shrink-0" />
              <span className="hidden md:block text-xs font-black uppercase tracking-widest">{item.n}</span>
            </button>
          ))}
        </nav>
        <button onClick={onLogout} className="mt-auto w-full flex items-center gap-3 p-4 rounded-2xl text-rose-400 hover:bg-rose-50 transition-all font-black uppercase text-xs tracking-widest">
          <LogOut className="w-5 h-5 shrink-0" />
          <span className="hidden md:block">Log Out</span>
        </button>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-6 md:p-12 overflow-y-auto">
        <header className="flex justify-between items-end mb-12">
          <div>
            <h1 className="text-3xl font-black tracking-tight text-slate-800">Your <span className="text-brand-orange">Marketplace</span></h1>
            <p className="text-slate-400 text-xs font-bold tracking-widest uppercase">Manage your global export products</p>
          </div>
          <button className="bg-brand-orange hover:bg-brand-orange-light text-white px-8 py-3 rounded-full font-black text-[10px] tracking-widest uppercase shadow-xl shadow-brand-orange/20 transition-all flex items-center gap-2 group">
            <Plus className="w-4 h-4 group-hover:rotate-90 transition-transform" /> Add New Product
          </button>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          <div className="bg-indigo-600 rounded-[40px] p-10 text-white relative overflow-hidden group shadow-xl shadow-indigo-100">
            <LayoutDashboard className="w-12 h-12 mb-6 opacity-20" />
            <div className="relative z-10">
              <div className="text-4xl font-black mb-1">2,481</div>
              <div className="text-[10px] font-black tracking-widest uppercase opacity-60">Global Impressions</div>
            </div>
          </div>
          <div className="bg-emerald-500 rounded-[40px] p-10 text-white relative overflow-hidden shadow-xl shadow-emerald-100">
            <Globe className="w-12 h-12 mb-6 opacity-20" />
            <div className="text-4xl font-black mb-1">12</div>
            <div className="text-[10px] font-black tracking-widest uppercase opacity-60">Active Countries</div>
          </div>
          <div className="bg-white rounded-[40px] border border-slate-200 p-10 shadow-sm relative overflow-hidden">
            <Zap className="w-12 h-12 mb-6 text-brand-orange opacity-20" />
            <div className="text-4xl font-black text-slate-800 mb-1">94%</div>
            <div className="text-[10px] font-black tracking-widest uppercase text-slate-300">Strategy Match</div>
          </div>
        </div>

        <div className="bg-white rounded-[48px] border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-8 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
             <h3 className="text-sm font-black tracking-widest uppercase text-slate-500">Inventory Management</h3>
             <div className="flex gap-2">
                <div className="w-3 h-3 bg-slate-200 rounded-full" />
                <div className="w-3 h-3 bg-slate-200 rounded-full" />
             </div>
          </div>
          <div className="overflow-x-auto">
             <table className="w-full text-left border-collapse">
               <thead>
                 <tr>
                   <th className="p-8 text-[10px] font-black uppercase tracking-widest text-slate-300">Product Name</th>
                   <th className="p-8 text-[10px] font-black uppercase tracking-widest text-slate-300">Category</th>
                   <th className="p-8 text-[10px] font-black uppercase tracking-widest text-slate-300">Export Status</th>
                   <th className="p-8 text-[10px] font-black uppercase tracking-widest text-slate-300">Price</th>
                   <th className="p-8 text-[10px] font-black uppercase tracking-widest text-slate-300">Stock</th>
                   <th className="p-8 text-[10px] font-black uppercase tracking-widest text-slate-300"></th>
                 </tr>
               </thead>
               <tbody className="divide-y divide-slate-50">
                 {products.map((p) => (
                   <tr key={p.id} className="hover:bg-slate-50/80 transition-all font-medium text-slate-600">
                     <td className="p-8 font-black text-slate-800">{p.name}</td>
                     <td className="p-8"><span className="px-3 py-1 bg-slate-100 rounded-full text-[10px] uppercase tracking-widest font-black text-slate-400">{p.category}</span></td>
                     <td className="p-8">
                        <span className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest inline-flex items-center gap-1.5 ${
                          p.status === 'active' ? 'bg-emerald-100 text-emerald-600' : 
                          p.status === 'draft' ? 'bg-slate-100 text-slate-400' : 'bg-brand-orange/10 text-brand-orange'
                        }`}>
                          <div className={`w-1.5 h-1.5 rounded-full ${
                             p.status === 'active' ? 'bg-emerald-500' : 
                             p.status === 'draft' ? 'bg-slate-300' : 'bg-brand-orange'
                          }`} />
                          {p.status.replace('_', ' ')}
                        </span>
                     </td>
                     <td className="p-8 text-slate-900 font-black">{p.price}</td>
                     <td className="p-8 font-bold">{p.stock}</td>
                     <td className="p-8 text-right">
                       <button className="text-slate-300 hover:text-slate-900 transition-colors"><Settings className="w-4 h-4" /></button>
                     </td>
                   </tr>
                 ))}
               </tbody>
             </table>
          </div>
        </div>
      </div>
    </div>
  );
};

const Navbar = ({ onCtaClick }: { onCtaClick: () => void }) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4 md:px-12 ${
      isScrolled ? 'bg-brand-dark/80 backdrop-blur-xl border-b border-white/5 py-3 shadow-2xl' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <a href="#" className="flex items-center gap-3 group">
          <div className="w-10 h-10 bg-brand-orange rounded-lg flex items-center justify-center text-white font-bold text-xl transition-transform group-hover:scale-110 shadow-[0_0_20px_rgba(255,92,0,0.4)]">A</div>
          <span className="font-display text-2xl md:text-3xl font-black tracking-tighter text-white">ADBC</span>
        </a>
        <div className="hidden md:flex items-center gap-8">
          {['스토리', '핵심가치', 'K-Export', '서비스'].map((item) => (
            <a 
              key={item} 
              href={`#${item}`} 
              className="text-xs font-bold tracking-[2px] uppercase text-slate-400 hover:text-brand-orange transition-colors relative"
            >
              {item}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-brand-orange transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
          <button 
            onClick={onCtaClick}
            className="bg-brand-orange text-white px-6 py-2.5 rounded-full text-[10px] font-black uppercase tracking-widest hover:bg-brand-orange-light transition-all shadow-lg shadow-brand-orange/20 active:scale-95"
          >
            Portal Access
          </button>
        </div>
      </div>
    </nav>
  );
};

export default function App() {
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isPwModalOpen, setIsPwModalOpen] = useState(false);
  const [pwInput, setPwInput] = useState('');
  const [pwError, setPwError] = useState(false);
  const [visitors, setVisitors] = useState<Visitor[]>([]);
  const [diagnosisResult, setDiagnosisResult] = useState<string | null>(null);
  const [isDiagnosing, setIsDiagnosing] = useState(false);
  const [currentView, setCurrentView] = useState<'landing' | 'login' | 'dashboard'>('landing');
  const formRef = useRef<HTMLDivElement>(null);

  // Load visitors from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('adbc_visitors');
    if (saved) setVisitors(JSON.parse(saved));
  }, []);

  const handleDiagnosis = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = {
      id: Date.now(),
      company: formData.get('company') as string,
      product: formData.get('product') as string,
      target: formData.get('target') as string,
      revenue: formData.get('revenue') as string,
      problem: formData.get('problem') as string,
      name: formData.get('name') as string,
      phone: formData.get('phone') as string,
      email: formData.get('email') as string,
      industry: formData.get('industry') as string,
      date: new Date().toLocaleDateString('ko-KR'),
      grade: (formData.get('revenue') as string === '200억 이상' ? 'high' : 'new') as 'high' | 'new',
    };

    setIsDiagnosing(true);
    
    // Static mock response instead of API call
    setTimeout(() => {
      const mockResult = `ADBC 전략 Insight

1. 시장 본질 분석: ${data.company}님의 ${data.product}은(는) 현재 ${data.target} 시장에서 독자적인 포지셔닝이 가능합니다. ${data.problem}의 본질은 내부 역량의 문제라기보다는 현지 규제 및 문화적 이해도 차이에서 기인한 일시적 병목현상으로 판단됩니다.

2. 성장을 위한 확신: ${data.revenue} 규모의 현재 비즈니스를 퀀텀 점프시키기 위해서는 유통 채널의 다각화보다는 핵심 타겟 고객에 대한 '심층 통찰'이 선행되어야 합니다. ADBC의 정밀 진단 시스템은 이 과정을 수개월에서 수주 단위로 단축시킵니다.

3. 실행 가능한 솔루션: 차별화된(Different) 브랜딩 전략을 전개하여 단순한 수출을 넘어선 브랜드 팬덤을 형성해야 합니다. 특히 ${data.target} 시장의 상위 5% 마켓 리더를 공략하는 전략적 파트너십 구축이 최우선 과제입니다.`;
      
      const newVisitor: Visitor = { ...data as any, diagnosis: mockResult };
      const updated = [newVisitor, ...visitors];
      setVisitors(updated);
      localStorage.setItem('adbc_visitors', JSON.stringify(updated));
      
      setDiagnosisResult(mockResult);
      setIsDiagnosing(false);
    }, 1500);
  };

  const handleAdminAuth = () => {
    if (pwInput === '1234') {
      setIsPwModalOpen(false);
      setIsAdminOpen(true);
      setPwError(false);
    } else {
      setPwError(true);
      setPwInput('');
    }
  };

  if (currentView === 'login') return <ManufacturerLogin onLogin={() => setCurrentView('dashboard')} onBack={() => setCurrentView('landing')} />;
  if (currentView === 'dashboard') return <ManufacturerDashboard onLogout={() => setCurrentView('landing')} />;

  return (
    <div className="relative overflow-hidden min-h-screen bg-brand-dark">
      {/* Visual Blobs for Trendy Look */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-brand-orange/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-indigo-500/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute top-[20%] right-[-5%] w-[30%] h-[30%] bg-emerald-500/5 blur-[100px] rounded-full pointer-events-none" />

      <Navbar onCtaClick={() => setCurrentView('login')} />

      {/* --- HERO SECTION --- */}
      <section className="relative min-h-[90vh] flex items-center justify-center pt-24 overflow-hidden">
        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="mb-8 inline-flex items-center gap-2 px-4 py-1.5 bg-brand-orange/10 border border-brand-orange/20 rounded-full"
          >
            <Sparkles className="w-4 h-4 text-brand-orange" />
            <span className="text-[10px] font-black uppercase tracking-[3px] text-brand-orange">Wisdom is the key to success</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-6xl md:text-9xl font-black tracking-tighter leading-[0.85] mb-8 text-white uppercase"
          >
            WISDOM IS THE <br />
            <span className="gradient-text">KEY TO SUCCESS</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg md:text-2xl text-slate-400 font-medium max-w-3xl mx-auto mb-12 leading-relaxed"
          >
            본질을 꿰뚫는 통찰과 실행 가능한 솔루션으로 <br className="hidden md:block" />
            글로벌 성장의 문을 엽니다.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-wrap justify-center gap-6"
          >
            <button 
              onClick={() => formRef.current?.scrollIntoView({ behavior: 'smooth' })}
              className="group bg-brand-orange hover:bg-brand-orange-light text-white px-10 py-5 rounded-2xl font-black uppercase tracking-widest transition-all shadow-[0_20px_40px_rgba(255,92,0,0.3)] hover:-translate-y-1 relative overflow-hidden"
            >
               <span className="relative z-10">Start Consult →</span>
               <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
            </button>
            <button 
              onClick={() => document.getElementById('스토리')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-brand-dark-2 border border-white/10 hover:border-brand-orange/50 text-white px-10 py-5 rounded-2xl font-black uppercase tracking-widest transition-all"
            >
              Discover Story
            </button>
          </motion.div>

          <div className="mt-20 relative h-[300px] flex items-center justify-center">
             <motion.div 
               animate={{ y: [0, -20, 0] }}
               transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
               className="absolute left-1/4 -translate-x-1/2 opacity-20 pointer-events-none"
             >
               <div className="card-3d bg-brand-dark-3 p-8 rounded-[40px] border border-white/5 rotate-12">
                  <Activity className="w-24 h-24 text-brand-orange" />
                  <div className="mt-4 text-[10px] font-black tracking-widest text-brand-orange/40 uppercase">Eagle Vision</div>
               </div>
             </motion.div>
             <motion.div 
               animate={{ y: [0, 20, 0] }}
               transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
               className="absolute right-1/4 translate-x-1/2 opacity-20 pointer-events-none"
             >
               <div className="card-3d bg-brand-dark-3 p-8 rounded-[40px] border border-white/5 -rotate-12">
                  <Key className="w-24 h-24 text-brand-orange" />
                  <div className="mt-4 text-[10px] font-black tracking-widest text-brand-orange/40 uppercase">Solution Key</div>
               </div>
             </motion.div>
             
             <div className="relative z-20">
                <div className="w-64 h-64 bg-brand-orange/20 rounded-full blur-3xl absolute -inset-4" />
                <div className="relative bg-brand-dark-2 border border-white/10 p-12 rounded-[60px] shadow-2xl card-3d">
                   <Target className="w-20 h-20 text-brand-orange mx-auto mb-6" />
                   <div className="text-2xl font-black tracking-tighter text-white uppercase">Growth Engine</div>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* --- ADBC STORY SECTION (BC vs AD) --- */}
      <section id="스토리" className="py-32 bg-brand-dark-2 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-12 mb-20 text-center">
          <h2 className="text-5xl md:text-7xl font-black tracking-tighter mb-6 uppercase text-white">The <span className="text-brand-orange">ADBC</span> Story</h2>
          <p className="text-slate-500 font-bold tracking-widest uppercase text-xs">Transforming Enterprise Destiny</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-white/5">
          <div className="relative group overflow-hidden bg-brand-dark p-20 lg:p-32">
             <div className="absolute top-10 left-10 font-display text-[200px] leading-none text-white/5 font-black pointer-events-none uppercase">BC</div>
             <div className="relative z-10 transition-transform duration-700 group-hover:-translate-y-4">
                <History className="w-16 h-16 text-slate-600 mb-10" />
                <h3 className="text-4xl font-black mb-6 text-slate-400 uppercase">Before Collaboration</h3>
                <div className="space-y-4 max-w-md">
                   <div className="flex items-start gap-4 p-4 rounded-2xl bg-white/5 border border-white/5 opacity-60">
                      <div className="w-2 h-2 rounded-full bg-rose-500 mt-2" />
                      <p className="text-sm font-medium text-slate-500 uppercase tracking-tighter">구시대의 혼돈과 성장의 정체</p>
                   </div>
                   <div className="flex items-start gap-4 p-4 rounded-2xl bg-white/5 border border-white/5 opacity-60">
                      <div className="w-2 h-2 rounded-full bg-rose-500 mt-2" />
                      <p className="text-sm font-medium text-slate-500 uppercase tracking-tighter">비효율적인 글로벌 진출 프로세스</p>
                   </div>
                   <div className="flex items-start gap-4 p-4 rounded-2xl bg-white/5 border border-white/5 opacity-60">
                      <div className="w-2 h-2 rounded-full bg-rose-500 mt-2" />
                      <p className="text-sm font-medium text-slate-500 uppercase tracking-tighter">데이터 없는 직관에 의존한 의사결정</p>
                   </div>
                </div>
             </div>
             <div className="absolute bottom-0 right-0 w-64 h-64 bg-rose-500/5 blur-[100px] group-hover:bg-rose-500/10 transition-colors" />
          </div>

          <div className="relative group overflow-hidden bg-brand-dark p-20 lg:p-32 border-l border-white/5">
             <div className="absolute top-10 right-10 font-display text-[200px] leading-none text-brand-orange/5 font-black pointer-events-none uppercase">AD</div>
             <div className="relative z-10 transition-transform duration-700 group-hover:-translate-y-4">
                <TrendingUp className="w-16 h-16 text-brand-orange mb-10" />
                <h3 className="text-4xl font-black mb-6 text-white uppercase leading-tight">After Deployment</h3>
                <div className="space-y-4 max-w-md">
                   <div className="flex items-start gap-4 p-6 rounded-3xl bg-brand-orange/10 border border-brand-orange/20">
                      <div className="w-2 h-2 rounded-full bg-brand-orange mt-2 animate-ping" />
                      <p className="text-sm font-bold text-slate-200 uppercase tracking-tighter">비약적인 도약과 글로벌 시장 선점</p>
                   </div>
                   <div className="flex items-start gap-4 p-6 rounded-3xl bg-brand-orange/10 border border-brand-orange/20">
                      <div className="w-2 h-2 rounded-full bg-brand-orange mt-2 animate-ping" />
                      <p className="text-sm font-bold text-slate-200 uppercase tracking-tighter">AI 기반의 정교한 타겟 마케팅 실행</p>
                   </div>
                   <div className="flex items-start gap-4 p-6 rounded-3xl bg-brand-orange/10 border border-brand-orange/20">
                      <div className="w-2 h-2 rounded-full bg-brand-orange mt-2 animate-ping" />
                      <p className="text-sm font-bold text-slate-200 uppercase tracking-tighter">확신에 찬 실행으로 만들어진 압도적 성과</p>
                   </div>
                </div>
             </div>
             <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-orange/5 blur-[100px] group-hover:bg-brand-orange/15 transition-colors" />
          </div>
        </div>
      </section>

      {/* --- K-EXPORT IDENTITY SECTION --- */}
      <section id="K-Export" className="py-32 bg-brand-dark relative overflow-hidden">
         <div className="max-w-7xl mx-auto px-6 md:px-12 mb-20 flex flex-col md:flex-row md:items-end justify-between gap-12">
            <div className="max-w-2xl">
               <div className="text-[10px] font-black tracking-[4px] uppercase text-brand-orange mb-6 flex items-center gap-3">
                  <span className="w-10 h-px bg-brand-orange" />
                  K-Export Accelerator
               </div>
               <h2 className="text-5xl md:text-8xl font-black tracking-tighter leading-none mb-8 text-white uppercase">THE K-IDENTITY <br /><span className="outline-text">EXPERTISE</span></h2>
               <p className="text-slate-400 font-medium text-lg leading-relaxed uppercase">
                  대한민국 제조사들의 정체성을 세계 무대로 전파합니다. <br />
                  <span className="text-white font-bold italic">K-Beauty, K-Food, K-Content</span> 수출의 최첨단 솔루션.
               </p>
            </div>
         </div>

         <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {[
               { t: 'K-Beauty', i: Sparkles, d: '글로벌 뷰티 트렌드 선도 및 브랜딩 확보' },
               { t: 'K-Food', i: Utensils, d: '전 세계 입맛을 사로잡는 대형 채널 입점' },
               { t: 'K-Content', i: Clapperboard, d: 'IP 비즈니스 확장 및 수익 극대화' }
            ].map((item) => (
               <div key={item.t} className="glass-card p-14 rounded-[60px] group hover:border-brand-orange transition-all duration-700 card-3d">
                  <div className="w-20 h-20 bg-brand-dark-3 rounded-3xl flex items-center justify-center mb-10 mx-auto group-hover:bg-brand-orange group-hover:text-white transition-all duration-500 shadow-xl border border-white/5">
                     <item.i className="w-10 h-10" />
                  </div>
                  <h3 className="text-3xl font-black mb-6 uppercase tracking-tighter text-white">{item.t}</h3>
                  <p className="text-slate-500 font-medium text-xs leading-relaxed group-hover:text-slate-200 transition-colors uppercase tracking-widest">{item.d}</p>
               </div>
            ))}
         </div>
      </section>

      {/* --- VALUES SECTION --- */}
      <section id="핵심가치" className="py-32 bg-brand-dark-2 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-12 text-center mb-24">
          <h2 className="text-5xl md:text-8xl font-black tracking-tighter text-white uppercase">ADBC <span className="text-brand-orange">DNA</span></h2>
        </div>

        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { l: 'A', w: 'Absolute', d: '압도적인 통찰과 진단. 표면이 아닌 본질을 봅니다.' },
            { l: 'D', w: 'Different', d: '차원이 다른 전략과 솔루션. 평범함을 거부합니다.' },
            { l: 'B', w: 'Beyond', d: '기대를 뛰어넘는 성과 도출. 한계를 뛰어넘습니다.' },
            { l: 'C', w: 'Confidence', d: '확장과 지속되는 신뢰. 성장을 확신합니다.' },
          ].map((item) => (
            <div 
               key={item.l}
               className="glass-card p-14 rounded-[64px] relative overflow-hidden group border-white/5 card-3d"
            >
               <div className="text-6xl font-black text-brand-orange mb-10 group-hover:scale-110 transition-transform origin-left">{item.l}</div>
               <h3 className="text-2xl font-black text-white mb-6 uppercase tracking-widest">{item.w}</h3>
               <p className="text-slate-500 font-medium text-xs leading-relaxed group-hover:text-slate-200 transition-colors uppercase tracking-tight">{item.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* --- CONSULTING / DIAGNOSIS --- */}
      <section ref={formRef} className="py-24 bg-brand-dark-2 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand-orange/5 blur-[120px] rounded-full translate-x-1/2 -translate-y-1/2" />
        
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 glass-card rounded-[60px] p-12 md:p-20 relative overflow-hidden border-white/5 card-3d">
            <div className="absolute top-0 right-0 p-12 opacity-[0.03]">
              <Lock className="w-56 h-56 text-white" />
            </div>
            
            <AnimatePresence mode="wait">
              {!diagnosisResult ? (
                <motion.form 
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleDiagnosis}
                  className="grid grid-cols-2 gap-x-8 gap-y-8 relative z-10"
                >
                  <div className="col-span-2 mb-6">
                    <h3 className="text-4xl font-black tracking-tight text-white mb-2 uppercase">Global Strategy Diagnosis</h3>
                    <p className="text-slate-500 text-sm font-medium uppercase tracking-widest">실시간 AI 분석을 통한 맞춤형 글로벌 진출 리포트 생성</p>
                  </div>
                  
                  <div className="col-span-2 space-y-2">
                    <label className="block text-[10px] font-black text-brand-orange uppercase tracking-[3px]">Enterprise Intelligence</label>
                    <input name="company" placeholder="회사명" required className="w-full px-6 py-5 bg-white/5 border border-white/10 rounded-3xl text-white focus:border-brand-orange outline-none transition-all placeholder:text-slate-600 font-medium" />
                  </div>
                  
                  <div className="col-span-1 space-y-2">
                    <label className="block text-[10px] font-black text-brand-orange uppercase tracking-[3px]">Sector</label>
                    <input name="product" placeholder="제품 카테고리 (e.g. K-Beauty)" required className="w-full px-6 py-5 bg-white/5 border border-white/10 rounded-3xl text-white focus:border-brand-orange outline-none transition-all placeholder:text-slate-600 font-medium" />
                  </div>

                  <div className="col-span-1 space-y-2">
                    <label className="block text-[10px] font-black text-brand-orange uppercase tracking-[3px]">Target Orb</label>
                    <input name="target" placeholder="목표 국가" required className="w-full px-6 py-5 bg-white/5 border border-white/10 rounded-3xl text-white focus:border-brand-orange outline-none transition-all placeholder:text-slate-600 font-medium" />
                  </div>

                  <div className="col-span-1 space-y-2">
                    <label className="block text-[10px] font-black text-brand-orange uppercase tracking-[3px]">Revenue Tier</label>
                    <select name="revenue" className="w-full px-6 py-5 bg-white/5 border border-white/10 rounded-3xl text-slate-400 focus:border-brand-orange outline-none transition-all appearance-none font-medium">
                      <option>10억 미만</option>
                      <option>10억 ~ 50억</option>
                      <option>50억 ~ 200억</option>
                      <option>200억 이상</option>
                    </select>
                  </div>

                  <div className="col-span-1 space-y-2">
                    <label className="block text-[10px] font-black text-brand-orange uppercase tracking-[3px]">Critical Block</label>
                    <select name="problem" className="w-full px-6 py-5 bg-white/5 border border-white/10 rounded-3xl text-slate-400 focus:border-brand-orange outline-none transition-all appearance-none font-medium">
                      <option>판로 및 바이어 부재</option>
                      <option>해외 인증 및 규제 문제</option>
                      <option>현지 마케팅 및 브랜딩 부족</option>
                      <option>수출 프로세스 복잡성</option>
                    </select>
                  </div>

                  <div className="col-span-2 grid grid-cols-2 gap-6 mt-4">
                    <input name="name" placeholder="담당자 성함" required className="w-full px-6 py-5 bg-white/5 border border-white/10 rounded-3xl text-white focus:border-brand-orange outline-none transition-all placeholder:text-slate-600 font-medium" />
                    <input name="phone" placeholder="연락처" required className="w-full px-6 py-5 bg-white/5 border border-white/10 rounded-3xl text-white focus:border-brand-orange outline-none transition-all placeholder:text-slate-600 font-medium" />
                  </div>

                  <div className="col-span-2 pt-10">
                    <button 
                      disabled={isDiagnosing}
                      type="submit" 
                      className="w-full py-6 bg-brand-orange hover:bg-brand-orange-light text-white font-black text-xl rounded-[32px] shadow-2xl shadow-brand-orange/20 disabled:opacity-50 transition-all hover:-translate-y-1 relative overflow-hidden group/btn"
                    >
                      <span className="relative z-10">{isDiagnosing ? 'ANALYZING MARKET...' : 'GENERATE AI STRATEGY REPORT →'}</span>
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover/btn:translate-x-full transition-transform duration-1000" />
                    </button>
                  </div>
                </motion.form>
              ) : (
                <motion.div 
                  key="result"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="h-full flex flex-col relative z-10"
                >
                  <div className="flex items-center justify-between mb-10">
                    <h3 className="text-4xl font-black tracking-tight text-white uppercase">Diagnosis Report</h3>
                    <button onClick={() => setDiagnosisResult(null)} className="px-6 py-2 bg-white/5 rounded-full text-[10px] font-black uppercase text-brand-orange hover:bg-white/10 transition-colors border border-white/10">Restart</button>
                  </div>
                  
                  <div className="flex-1 glass-card border border-white/10 rounded-[40px] p-10 mb-10 overflow-y-auto max-h-[500px]">
                    <div className="prose prose-invert prose-brand text-slate-400 whitespace-pre-wrap font-medium leading-[1.8] text-sm md:text-base selection:bg-brand-orange/30">
                      {diagnosisResult}
                    </div>
                  </div>

                  <button 
                    onClick={() => window.open('https://pf.kakao.com/_xxxx', '_blank')}
                    className="w-full py-6 bg-white border border-white/10 hover:bg-brand-orange hover:text-white text-brand-dark font-black text-xl rounded-[32px] transition-all shadow-2xl card-3d"
                  >
                    1:1 DEEP COUNSELING CONNECT →
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="lg:col-span-5 grid grid-rows-6 gap-8">
             <div className="row-span-3 bg-brand-dark-3 border border-white/5 rounded-[60px] p-12 text-white flex flex-col justify-between relative overflow-hidden group card-3d">
                <div className="relative z-10">
                  <div className="text-[10px] font-black tracking-[4px] uppercase text-brand-orange mb-6 px-4 py-1.5 bg-brand-orange/10 inline-block rounded-full border border-brand-orange/20">Success Narrative</div>
                  <h4 className="text-3xl font-black tracking-tighter mb-6 leading-tight uppercase">Breaking <br /> Through <span className="text-brand-orange">EU</span> <br /> Compliance.</h4>
                  <p className="text-slate-500 font-medium text-sm leading-relaxed mb-8 uppercase tracking-tight">ADBC's real-time diagnosis prevented a $2M market entry failure for K-Beauty firm 'L'.</p>
                </div>
                <div className="flex items-center gap-5">
                   <div className="w-14 h-14 bg-gradient-to-br from-brand-orange to-amber-500 rounded-2xl flex items-center justify-center text-white font-black text-xl">L</div>
                   <div>
                     <div className="font-black text-sm uppercase tracking-widest text-white">Project Lumiere</div>
                     <div className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-0.5">Success Case, 2024</div>
                   </div>
                </div>
                <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-brand-orange/5 rounded-full blur-3xl pointer-events-none" />
             </div>

             <div className="row-span-3 bg-brand-dark rounded-[60px] p-12 text-white flex flex-col items-center justify-center text-center border border-white/10 card-3d group shadow-2xl">
                <div className="w-24 h-24 bg-brand-orange/10 rounded-full flex items-center justify-center mb-8 border border-brand-orange/20 group-hover:scale-110 transition-transform duration-500">
                    <ShieldCheck className="w-12 h-12 text-brand-orange shadow-[0_0_20px_rgba(255,92,0,0.5)]" />
                </div>
                <h4 className="text-3xl font-black mb-4 leading-tight uppercase tracking-tighter">Certified Mastery</h4>
                <p className="text-[10px] font-black uppercase tracking-[4px] text-brand-orange bg-brand-orange/10 px-4 py-1.5 rounded-full border border-brand-orange/20">ISO 9001:2015 COMPLIANT</p>
             </div>
          </div>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="bg-brand-dark-3 pt-32 pb-12 px-6 md:px-12 border-t border-white/5 relative overflow-hidden">
        <div className="absolute bottom-0 left-0 w-full h-[600px] bg-brand-orange/[0.02] blur-[150px] -z-10 translate-y-1/2" />
        
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-20 mb-32">
          <div className="col-span-1 md:col-span-2">
            <a href="#" className="flex items-center gap-4 mb-10 group">
              <div className="w-14 h-14 bg-brand-orange rounded-2xl flex items-center justify-center text-white font-black text-2xl shadow-2xl group-hover:rotate-12 transition-transform">A</div>
              <span className="font-display text-4xl font-black tracking-tighter text-white uppercase group-hover:text-brand-orange transition-colors">ADBC</span>
            </a>
            <div className="text-[10px] uppercase tracking-[5px] text-brand-orange font-black mb-10">Wisdom is the Key to Success</div>
            <p className="text-slate-500 text-sm font-medium leading-relaxed max-w-sm mb-12 uppercase tracking-tight">
               본질을 꿰뚫는 통찰과 <br />
               실행을 통한 압도적인 결과. <br />
               ADBC와 함께 글로벌 시장을 설계하세요.
            </p>
            <div className="space-y-6">
               <div className="flex items-center gap-5 text-slate-400 text-sm font-black group cursor-pointer hover:text-white transition-colors uppercase tracking-widest">
                  <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center group-hover:bg-brand-orange transition-colors">
                    <Mail className="w-4 h-4" />
                  </div>
                  <span>newsong1000@naver.com</span>
               </div>
               <div className="flex items-center gap-5 text-slate-400 text-sm font-black group cursor-pointer hover:text-white transition-colors uppercase tracking-widest">
                  <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center group-hover:bg-brand-orange transition-colors">
                    <Phone className="w-4 h-4" />
                  </div>
                  <span>+82-10-2403-0903</span>
               </div>
            </div>
          </div>
          
          <div>
            <h5 className="text-[10px] font-black tracking-[5px] uppercase text-slate-700 mb-10">Strategic Verticals</h5>
            <div className="space-y-6">
              {[
                  { t: '글로벌 진출 전략', i: Globe },
                  { t: '바이어 발굴 솔루션', i: Users },
                  { t: '시장 진입 컨설팅', i: Target },
                  { t: '현지 브랜딩 최적화', i: Sparkles }
              ].map(item => (
                <a key={item.t} href="#" className="flex items-center gap-4 text-xs text-slate-500 font-black hover:text-brand-orange transition-all group uppercase tracking-widest">
                   <item.i className="w-4 h-4 text-slate-800 group-hover:text-brand-orange" />
                   {item.t}
                </a>
              ))}
            </div>
          </div>

          <div>
             <h5 className="text-[10px] font-black tracking-[5px] uppercase text-slate-700 mb-10">Global Access</h5>
             <div className="space-y-6 text-[10px] font-black text-slate-500 uppercase tracking-[3px]">
               <div className="flex items-center gap-3"><div className="w-1.5 h-1.5 rounded-full bg-brand-orange" /> ISO 9001:2015</div>
               <div className="flex items-center gap-3"><div className="w-1.5 h-1.5 rounded-full bg-indigo-500" /> GDPR COMPLIANT</div>
               <div className="flex items-center gap-3"><div className="w-1.5 h-1.5 rounded-full bg-emerald-500" /> K-TRADE PARTNER</div>
             </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto pt-16 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-10">
          <p className="text-[9px] tracking-[4px] text-slate-700 font-black uppercase text-center md:text-left leading-relaxed">
            © 2025 ADBC INC. — THE CORE ARCHITECTS OF K-IDENTITY EXPORT.
          </p>
          <div className="flex gap-6">
            <button 
              onClick={() => setIsPwModalOpen(true)}
              className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-600 hover:text-brand-orange hover:bg-white/10 hover:border-brand-orange transition-all group card-3d"
            >
              <Key className="w-5 h-5 group-hover:scale-110 transition-transform" />
            </button>
          </div>
        </div>
      </footer>

      {/* --- ADMIN MODALS --- */}
      <AnimatePresence>
        {isPwModalOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-brand-dark/80 backdrop-blur-xl flex items-center justify-center p-6"
          >
            <div className="glass-card bg-brand-dark-2 rounded-[56px] p-12 md:p-16 max-w-sm w-full text-center relative shadow-[0_40px_80px_-20px_rgba(0,0,0,0.8)] border-white/5 card-3d">
               <button onClick={() => setIsPwModalOpen(false)} className="absolute top-8 right-8 text-slate-600 hover:text-white transition-colors"><X className="w-6 h-6" /></button>
               <div className="w-20 h-20 bg-brand-orange/10 rounded-3xl flex items-center justify-center mx-auto mb-10 border border-brand-orange/20 shadow-[0_0_20px_rgba(255,92,0,0.2)]">
                 <Lock className="w-10 h-10 text-brand-orange" />
               </div>
               <h3 className="text-3xl font-black tracking-tight text-white mb-2 uppercase">Core Access</h3>
               <p className="text-slate-500 text-[10px] font-black tracking-[5px] mb-12 uppercase">Authorization Required</p>
               <input 
                 autoFocus
                 type="password" 
                 value={pwInput}
                 onChange={(e) => setPwInput(e.target.value)}
                 onKeyDown={(e) => e.key === 'Enter' && handleAdminAuth()}
                 placeholder="••••••"
                 className="w-full bg-white/5 border border-white/10 rounded-2xl p-6 text-3xl text-center font-black tracking-[15px] mb-8 outline-none focus:border-brand-orange transition-all placeholder:text-slate-800 text-white"
               />
               <button 
                 onClick={handleAdminAuth}
                 className="w-full bg-brand-orange hover:bg-brand-orange-light text-white py-6 rounded-2xl font-black text-sm tracking-[3px] uppercase transition-all shadow-2xl shadow-brand-orange/20 active:scale-[0.98]"
               >
                 Verify & Sync →
               </button>
               {pwError && <div className="text-rose-500 text-[10px] mt-8 font-black uppercase tracking-[3px] animate-shake">Security Breach Detected</div>}
            </div>
          </motion.div>
        )}

        {isAdminOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed inset-0 z-[110] bg-slate-50 overflow-y-auto"
          >
            <div className="max-w-7xl mx-auto px-6 md:px-12 py-12">
              <div className="flex items-center justify-between mb-12">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-slate-900 rounded-xl flex items-center justify-center text-white font-black text-xl">A</div>
                  <div>
                    <h2 className="text-2xl font-black tracking-tight text-slate-800 uppercase">Lead Management <span className="text-brand-orange">System</span></h2>
                    <p className="text-slate-400 text-[10px] font-bold tracking-[4px] uppercase mt-1">ADBC GLOBAL CRM — ADMIN ONLY</p>
                  </div>
                </div>
                <button 
                  onClick={() => setIsAdminOpen(false)}
                  className="bg-white border border-slate-200 px-8 py-3 rounded-full text-[10px] font-black tracking-widest uppercase text-slate-400 hover:bg-slate-50 hover:text-slate-600 transition-all flex items-center gap-3"
                >
                  <X className="w-4 h-4" /> Close Dashboard
                </button>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                {[
                  { l: 'Total Leads', v: visitors.length, color: 'brand-orange' },
                  { l: 'High Value', v: visitors.filter(v => v.grade === 'high').length, color: 'emerald-500' },
                  { l: 'Fresh Leads', v: visitors.filter(v => v.grade === 'new').length, color: 'slate-400' },
                  { l: 'Target Markets', v: [...new Set(visitors.map(v => v.country))].length, color: 'brand-orange' },
                ].map((stat) => (
                  <div key={stat.l} className="bg-white border border-slate-200 p-8 rounded-[32px] shadow-sm">
                    <div className={`text-4xl font-black text-${stat.color} mb-1`}>{stat.v}</div>
                    <div className="text-[10px] font-black tracking-widest uppercase text-slate-300">{stat.l}</div>
                  </div>
                ))}
              </div>

              <div className="bg-white rounded-[40px] border border-slate-200 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-100">
                        <th className="p-8 text-[10px] font-black uppercase tracking-widest text-slate-400">Index</th>
                        <th className="p-8 text-[10px] font-black uppercase tracking-widest text-slate-400">Client / Company</th>
                        <th className="p-8 text-[10px] font-black uppercase tracking-widest text-slate-400">Industry / Region</th>
                        <th className="p-8 text-[10px] font-black uppercase tracking-widest text-slate-400">Contact Info</th>
                        <th className="p-8 text-[10px] font-black uppercase tracking-widest text-slate-400">Lead Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                      {visitors.map((v, i) => (
                        <tr key={v.id} className="hover:bg-slate-50/50 transition-all group">
                          <td className="p-8 text-sm font-bold text-slate-300">#{(i + 1).toString().padStart(2, '0')}</td>
                          <td className="p-8 text-sm">
                             <div className="font-black text-slate-800">{v.name}</div>
                             <div className="text-xs text-slate-400 font-bold">{v.company}</div>
                          </td>
                          <td className="p-8 text-sm">
                             <div className="font-bold text-slate-600">{v.industry}</div>
                             <div className="text-[10px] text-brand-orange font-black uppercase tracking-wider">{v.country}</div>
                          </td>
                          <td className="p-8 text-sm">
                             <div className="font-bold text-slate-600">{v.phone}</div>
                             <div className="text-[10px] text-slate-300 font-bold">{v.email}</div>
                          </td>
                          <td className="p-8">
                            <span className={`text-[9px] font-black uppercase tracking-widest px-4 py-1.5 rounded-full ${
                              v.grade === 'high' ? 'bg-emerald-100 text-emerald-600' : 'bg-slate-100 text-slate-400'
                            }`}>
                              {v.grade === 'high' ? 'High Priority' : 'New Lead'}
                            </span>
                          </td>
                        </tr>
                      ))}
                      {visitors.length === 0 && (
                        <tr>
                          <td colSpan={5} className="p-32 text-center">
                            <div className="max-w-xs mx-auto">
                              <ShieldAlert className="w-12 h-12 text-slate-100 mx-auto mb-6" />
                              <div className="text-xl font-black text-slate-200 tracking-tight uppercase">No data units found</div>
                              <p className="text-slate-100 text-[10px] font-bold uppercase tracking-widest mt-2">The database is currently clear of active leads</p>
                            </div>
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

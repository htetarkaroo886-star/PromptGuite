
import React, { useState, useEffect, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Sparkles, 
  Copy, 
  Check, 
  History, 
  Trash2,
  Layout,
  ExternalLink,
  Flame,
  Smartphone,
  Globe,
  Settings,
  ArrowRight,
  Code,
  Zap,
  ChevronDown,
  ChevronUp,
  Cpu,
  Monitor
} from 'lucide-react';
import { GoogleGenAI } from "@google/genai";

// --- Configuration ---
const PLATFORMS = [
  { id: 'claude', name: 'Claude.ai', color: 'bg-orange-500/10 text-orange-400 border-orange-500/20' },
  { id: 'chatgpt', name: 'ChatGPT', color: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' },
  { id: 'replit', name: 'Replit Agent', color: 'bg-blue-500/10 text-blue-400 border-blue-500/20' },
  { id: 'gemini', name: 'Gemini', color: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20' }
];

const APP_TYPES = [
  { id: 'web', name: 'Web App', icon: Globe },
  { id: 'mobile', name: 'Mobile App', icon: Smartphone },
  { id: 'tool', name: 'Utility Tool', icon: Settings }
];

interface PromptState {
  appType: string;
  appName: string;
  features: string;
  designStyle: string;
  platform: string;
  context: string;
}

interface SavedHistory {
  id: string;
  timestamp: number;
  prompt: string;
  appName: string;
  platform: string;
}

const INITIAL_STATE: PromptState = {
  appType: 'web',
  appName: '',
  features: '',
  designStyle: '',
  platform: 'claude',
  context: ''
};

// --- Components ---

const FlameIcon = () => (
  <div className="relative flex items-center justify-center w-12 h-12">
    <div className="absolute inset-0 bg-purple-600 blur-xl opacity-20 animate-pulse"></div>
    <Flame className="flame-icon w-8 h-8 text-indigo-500" />
  </div>
);

const PlatformChip = ({ platform, selected, onClick }: any) => {
  const p = PLATFORMS.find(item => item.id === platform)!;
  return (
    <button
      onClick={() => onClick(platform)}
      className={`px-4 py-2 rounded-xl text-sm font-medium border transition-all duration-300 ${
        selected 
          ? `${p.color} ring-2 ring-white/10 scale-105 shadow-[0_0_20px_rgba(124,58,237,0.3)]` 
          : 'border-white/5 bg-white/5 text-gray-500 hover:text-gray-300'
      }`}
    >
      {p.name}
    </button>
  );
};

export default function App() {
  const [state, setState] = useState<PromptState>(INITIAL_STATE);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedPrompt, setGeneratedPrompt] = useState('');
  const [copied, setCopied] = useState(false);
  const [history, setHistory] = useState<SavedHistory[]>([]);
  const [showHistory, setShowHistory] = useState(false);
  const [page, setPage] = useState<'home' | 'generator'>('home');

  useEffect(() => {
    const saved = localStorage.getItem('blaze_history');
    if (saved) setHistory(JSON.parse(saved));
  }, []);

  const saveHistory = (prompt: string) => {
    const newEntry: SavedHistory = {
      id: Math.random().toString(36).substr(2, 9),
      timestamp: Date.now(),
      prompt,
      appName: state.appName || 'Untitled App',
      platform: state.platform
    };
    const updated = [newEntry, ...history].slice(0, 10);
    setHistory(updated);
    localStorage.setItem('blaze_history', JSON.stringify(updated));
  };

  const handleRefine = async () => {
    if (!state.appName || !state.features) return;
    setIsGenerating(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
      const prompt = `Act as an elite full-stack engineer and prompt engineer. 
      Generate a technical master-prompt for ${state.platform} to build a ${state.appType} called "${state.appName}".
      
      Core Requirements:
      ${state.features}
      
      Design Style:
      ${state.designStyle || 'Modern, clean, and performant'}
      
      Instructions for AI:
      1. Define the stack (prefer modern, high-performance tech).
      2. Outline the component hierarchy.
      3. Specify the state management.
      4. Detail the UI aesthetic.
      
      The output should be the literal prompt I paste into ${state.platform}. Use a professional, specific technical tone.`;

      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
        config: { temperature: 0.8 }
      });

      const result = response.text || "Failed to generate.";
      setGeneratedPrompt(result);
      saveHistory(result);
    } catch (err) {
      console.error(err);
    } finally {
      setIsGenerating(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedPrompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen text-gray-200">
      <AnimatePresence mode="wait">
        {page === 'home' ? (
          <motion.div
            key="home"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -20 }}
            className="flex flex-col items-center justify-center min-h-screen p-6 text-center"
          >
            <FlameIcon />
            <motion.h1 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="mt-6 text-5xl md:text-7xl font-extrabold tracking-tighter text-gradient mb-4"
            >
              From idea to code <br/> in 10 seconds.
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-gray-400 text-lg md:text-xl max-w-2xl mb-12"
            >
              Generate perfect prompts that actually build working apps. <br/> Optimized for Claude, ChatGPT, and Replit.
            </motion.p>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setPage('generator')}
              className="px-10 py-5 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl font-bold text-white shadow-2xl shadow-indigo-500/20 flex items-center gap-3"
            >
              Start Generating <ArrowRight size={20} />
            </motion.button>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-20 max-w-4xl w-full">
              {[
                { title: 'Web Apps', icon: Monitor, desc: 'Full-stack React/Next.js architectures' },
                { title: 'Mobile Apps', icon: Smartphone, desc: 'React Native & Flutter technical specs' },
                { title: 'Utility Tools', icon: Cpu, desc: 'Scripts, CLI tools & complex automations' }
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 + i * 0.1 }}
                  className="glass p-8 rounded-3xl text-left group hover:border-indigo-500/50 transition-all duration-300 cursor-default"
                >
                  <item.icon className="text-indigo-400 mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="generator"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-6xl mx-auto px-6 py-12"
          >
            <div className="flex items-center justify-between mb-12">
              <button onClick={() => setPage('home')} className="flex items-center gap-2 group">
                <FlameIcon />
                <span className="font-bold text-xl tracking-tight group-hover:text-indigo-400 transition-colors">Blaze's Prompt</span>
              </button>
              <div className="flex items-center gap-4">
                <button 
                  onClick={() => setShowHistory(!showHistory)}
                  className="p-3 glass rounded-xl text-gray-400 hover:text-white transition-colors"
                >
                  <History size={20} />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              {/* Form Column */}
              <div className="lg:col-span-7 space-y-6">
                <div className="glass rounded-3xl p-8 space-y-8">
                  <div className="space-y-4">
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">Platform & Architecture</label>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <span className="text-xs text-gray-600">AI Model Target</span>
                        <div className="flex flex-wrap gap-2">
                          {PLATFORMS.map(p => (
                            <PlatformChip 
                              key={p.id} 
                              platform={p.id} 
                              selected={state.platform === p.id} 
                              onClick={(id: string) => setState({...state, platform: id})} 
                            />
                          ))}
                        </div>
                      </div>
                      <div className="space-y-2">
                        <span className="text-xs text-gray-600">Application Type</span>
                        <div className="grid grid-cols-3 gap-2">
                          {APP_TYPES.map(type => (
                            <button
                              key={type.id}
                              onClick={() => setState({...state, appType: type.id})}
                              className={`p-3 rounded-xl border flex flex-col items-center gap-2 transition-all ${
                                state.appType === type.id 
                                  ? 'border-indigo-500 bg-indigo-500/10 text-white' 
                                  : 'border-white/5 bg-white/5 text-gray-500'
                              }`}
                            >
                              <type.icon size={18} />
                              <span className="text-[10px] font-bold uppercase">{type.name}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">General Info</label>
                    <input 
                      type="text"
                      placeholder="App Name (e.g., Nova Dashboard)"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all text-white placeholder:text-gray-700"
                      value={state.appName}
                      onChange={(e) => setState({...state, appName: e.target.value})}
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">Core Features</label>
                    <textarea 
                      rows={6}
                      placeholder="• Real-time charts&#10;• Auth with Supabase&#10;• Dark mode sync..."
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all text-white placeholder:text-gray-700 resize-none font-mono text-sm leading-relaxed"
                      value={state.features}
                      onChange={(e) => setState({...state, features: e.target.value})}
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">Design Style & Context</label>
                    <input 
                      type="text"
                      placeholder="Glassmorphism, Minimalist, Linear style..."
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all text-white placeholder:text-gray-700"
                      value={state.designStyle}
                      onChange={(e) => setState({...state, designStyle: e.target.value})}
                    />
                  </div>

                  <button
                    onClick={handleRefine}
                    disabled={isGenerating || !state.appName || !state.features}
                    className="w-full py-5 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl font-bold text-white shadow-xl shadow-indigo-500/20 flex items-center justify-center gap-3 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 disabled:grayscale"
                  >
                    {isGenerating ? <Zap className="animate-spin" /> : <Sparkles />}
                    {isGenerating ? 'Engineering Prompt...' : 'Generate Technical Master-Prompt'}
                  </button>
                </div>
              </div>

              {/* Preview Column */}
              <div className="lg:col-span-5">
                <div className="lg:sticky lg:top-24 space-y-6">
                  <div className="bg-gray-900 rounded-3xl overflow-hidden flex flex-col border border-white/10 shadow-2xl">
                    <div className="px-6 py-4 bg-gray-800/50 border-b border-white/5 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Code size={16} className="text-indigo-400" />
                        <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Output Prompt</span>
                      </div>
                      <button 
                        onClick={copyToClipboard}
                        className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs font-bold transition-all ${
                          copied 
                            ? 'bg-green-500/20 text-green-400 border-green-500/30' 
                            : 'bg-white/5 text-gray-500 border-white/10 hover:text-white'
                        }`}
                      >
                        {copied ? <Check size={14} /> : <Copy size={14} />}
                        {copied ? 'Copied' : 'Copy'}
                      </button>
                    </div>
                    <div className="p-8 min-h-[500px] max-h-[700px] overflow-y-auto">
                      {!generatedPrompt ? (
                        <div className="flex flex-col items-center justify-center h-full text-center space-y-4 opacity-20">
                          <Layout size={48} />
                          <p className="text-sm italic">Generation will appear here...</p>
                        </div>
                      ) : (
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          className="font-mono text-sm leading-relaxed text-green-400/90 whitespace-pre-wrap"
                        >
                          {generatedPrompt}
                        </motion.div>
                      )}
                    </div>
                  </div>

                  {/* Tips Card */}
                  <div className="p-6 glass rounded-3xl border-indigo-500/20">
                    <h4 className="text-xs font-bold text-indigo-400 uppercase mb-3 flex items-center gap-2">
                      <Sparkles size={14} /> Pro Tip
                    </h4>
                    <p className="text-xs text-gray-500 leading-relaxed">
                      For best results with {state.platform === 'claude' ? 'Claude' : 'ChatGPT'}, describe the specific state library you prefer (e.g., Zustand vs. Redux). Blaze's Prompt adds this automatically if you specify it in features.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* History Slide-over */}
      <AnimatePresence>
        {showHistory && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowHistory(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              className="fixed right-0 top-0 bottom-0 w-full max-w-md glass z-[101] shadow-[-20px_0_50px_rgba(0,0,0,0.5)] p-8 overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                  <History /> History
                </h2>
                <button onClick={() => setShowHistory(false)} className="text-gray-500 hover:text-white">✕</button>
              </div>
              
              <div className="space-y-4">
                {history.length === 0 ? (
                  <p className="text-gray-600 italic text-center py-20">No history yet.</p>
                ) : (
                  history.map((item) => (
                    <div key={item.id} className="p-5 rounded-2xl bg-white/5 border border-white/5 hover:border-indigo-500/30 transition-all group">
                      <div className="flex justify-between items-start mb-2">
                        <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest">{item.platform}</span>
                        <span className="text-[10px] text-gray-600">{new Date(item.timestamp).toLocaleDateString()}</span>
                      </div>
                      <h3 className="font-bold text-white mb-2">{item.appName}</h3>
                      <button 
                        onClick={() => {
                          setGeneratedPrompt(item.prompt);
                          setShowHistory(false);
                          setPage('generator');
                        }}
                        className="text-xs text-indigo-500 hover:underline"
                      >
                        Restore Output
                      </button>
                    </div>
                  ))
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <footer className="py-12 px-6 opacity-30 text-center">
        <p className="text-xs font-medium tracking-[0.2em] uppercase">Built for the AI-First Era • © 2025 Blaze's Prompt</p>
      </footer>
    </div>
  );
}

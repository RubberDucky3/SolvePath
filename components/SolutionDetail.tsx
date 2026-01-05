
import React, { useState, useRef, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle, ListChecks, Users, Hammer, Wallet, Calendar, Sparkles, Loader2, PlayCircle, History, Zap, Send, MessageSquare, Bot, User, RefreshCw } from 'lucide-react';
import { generateActionPlan, startSolutionChat, refineActionPlan } from '../services/gemini';
import { Solution, ActionPlan } from '../types';
import { Chat, GenerateContentResponse } from '@google/genai';
import ReactMarkdown from 'react-markdown';

interface Message {
  role: 'user' | 'model';
  text: string;
}

const SolutionDetail: React.FC = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const solution = state?.solution as Solution;
  const originalQuery = state?.query as string;

  const [loadingPlan, setLoadingPlan] = useState(false);
  const [refiningPlan, setRefiningPlan] = useState(false);
  const [actionPlan, setActionPlan] = useState<ActionPlan | null>(null);
  const [lang, setLang] = useState(localStorage.getItem('solvepath_lang') || 'en');
  
  // Chat state
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: `Hello! I'm your strategy consultant. I've analyzed **${solution?.name}** in depth. How can I help you refine or implement this intervention today?` }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatInstance = useRef<Chat | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleLang = (e: any) => setLang(e.detail);
    window.addEventListener('langChange', handleLang);
    return () => window.removeEventListener('langChange', handleLang);
  }, []);

  useEffect(() => {
    if (solution && !chatInstance.current) {
      chatInstance.current = startSolutionChat(solution, originalQuery, lang);
    }
  }, [solution, originalQuery, lang]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  if (!solution) {
    return (
      <div className="text-center py-20">
        <p>Solution not found.</p>
        <button onClick={() => navigate('/explore')} className="text-emerald-600 font-bold mt-4">Return to Explorer</button>
      </div>
    );
  }

  const handleGeneratePlan = async () => {
    setLoadingPlan(true);
    try {
      const plan = await generateActionPlan(solution, originalQuery, lang);
      setActionPlan(plan);
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingPlan(false);
    }
  };

  const handleRefinePlan = async () => {
    if (!actionPlan || messages.length < 2) return;
    setRefiningPlan(true);
    try {
      const updatedPlan = await refineActionPlan(solution, actionPlan, messages, lang);
      setActionPlan(updatedPlan);
      setMessages(prev => [...prev, { 
        role: 'model', 
        text: "I've successfully updated the **Implementation Roadmap** below based on our discussion." 
      }]);
    } catch (err) {
      console.error("Refinement error:", err);
    } finally {
      setRefiningPlan(false);
    }
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || isTyping || !chatInstance.current) return;

    const userText = inputValue.trim();
    setInputValue('');
    setMessages(prev => [...prev, { role: 'user', text: userText }]);
    setIsTyping(true);

    try {
      const result = await chatInstance.current.sendMessageStream({ message: userText });
      let fullResponse = '';
      setMessages(prev => [...prev, { role: 'model', text: '' }]);
      for await (const chunk of result) {
        const part = chunk as GenerateContentResponse;
        fullResponse += (part.text || '');
        setMessages(prev => {
          const newMessages = [...prev];
          newMessages[newMessages.length - 1].text = fullResponse;
          return newMessages;
        });
      }
    } catch (err) {
      console.error("Chat error:", err);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">
      <button 
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-slate-500 hover:text-slate-900 transition-colors mb-6 group"
      >
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
        Back to search results
      </button>

      {/* Main Solution Card */}
      <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-slate-100 mb-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-12 opacity-5">
            <Zap className="w-48 h-48" />
        </div>

        <div className="flex flex-wrap items-center gap-4 mb-6">
          <span className="bg-amber-100 text-amber-700 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider flex items-center gap-1">
            <Zap className="w-3 h-3" /> Evolved Intervention
          </span>
          <span className="bg-blue-100 text-blue-700 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
            {solution.evidenceQuality} Confidence
          </span>
        </div>

        <h2 className="text-4xl font-bold text-slate-900 mb-6">{solution.name}</h2>
        
        {/* Statistics Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8 py-6 border-y border-slate-50">
          <div>
            <div className="flex items-center gap-2 text-slate-400 text-xs uppercase tracking-widest font-bold mb-1">
              <Sparkles className="w-3 h-3 text-emerald-500" /> Impact
            </div>
            <p className="text-lg font-bold text-slate-800">{solution.effectiveness}</p>
          </div>
          <div>
            <div className="flex items-center gap-2 text-slate-400 text-xs uppercase tracking-widest font-bold mb-1">
              <Wallet className="w-3 h-3 text-orange-500" /> Cost Efficiency
            </div>
            <p className="text-lg font-bold text-slate-800">{solution.cost}</p>
          </div>
          <div>
            <div className="flex items-center gap-2 text-slate-400 text-xs uppercase tracking-widest font-bold mb-1">
              <Calendar className="w-3 h-3 text-blue-500" /> Deployment
            </div>
            <p className="text-lg font-bold text-slate-800">{solution.timeframe}</p>
          </div>
          <div>
            <div className="flex items-center gap-2 text-slate-400 text-xs uppercase tracking-widest font-bold mb-1">
              <CheckCircle className="w-3 h-3 text-emerald-500" /> Scalability
            </div>
            <p className="text-lg font-bold text-slate-800">{solution.geographicSuccess}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            <div className="prose prose-slate max-w-none">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-emerald-500" />
                    Innovation Logic
                </h3>
                <p className="text-slate-700 text-lg leading-relaxed bg-slate-50 p-6 rounded-2xl border-l-4 border-emerald-500">
                    {solution.innovationReasoning}
                </p>
            </div>
            <div>
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                    <History className="w-5 h-5 text-slate-400" />
                    Sources
                </h3>
                <ul className="space-y-2">
                    {solution.precursorInterventions.map((p, i) => (
                        <li key={i} className="flex items-center gap-3 p-3 bg-white border border-slate-100 rounded-xl text-slate-600 text-sm">
                            <div className="w-2 h-2 bg-slate-200 rounded-full" />
                            {p}
                        </li>
                    ))}
                </ul>
            </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
            {!actionPlan && (
                <button
                    onClick={handleGeneratePlan}
                    disabled={loadingPlan}
                    className="flex-1 bg-slate-900 hover:bg-slate-800 text-white px-8 py-4 rounded-xl font-bold transition-all flex items-center justify-center gap-2 disabled:opacity-50 shadow-lg"
                >
                    {loadingPlan ? <Loader2 className="w-5 h-5 animate-spin" /> : <PlayCircle className="w-5 h-5" />}
                    Generate Deployment Plan
                </button>
            )}
        </div>
      </div>

      {/* Action Plan */}
      {actionPlan && (
        <div className={`space-y-8 animate-in slide-in-from-bottom-8 duration-700 mb-12 relative ${refiningPlan ? 'opacity-50 grayscale pointer-events-none' : ''}`}>
          <div className="flex justify-between items-center px-4">
            <h3 className="text-2xl font-bold text-slate-900">Deployment Roadmap</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="md:col-span-2 space-y-6">
              {actionPlan.phases.map((phase, i) => (
                <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex gap-6">
                  <div className="flex-shrink-0 flex flex-col items-center">
                    <div className="w-10 h-10 bg-emerald-500 text-white font-bold flex items-center justify-center rounded-full shadow-lg">
                      {i + 1}
                    </div>
                    {i < actionPlan.phases.length - 1 && <div className="w-0.5 h-full bg-slate-100 my-2" />}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-lg text-slate-900 mb-1">{phase.title}</h4>
                    <span className="text-xs text-emerald-600 font-bold uppercase mb-3 block">{phase.duration}</span>
                    <ul className="space-y-2">
                      {phase.tasks.map((task, j) => (
                        <li key={j} className="flex gap-3 text-sm text-slate-600">
                          <div className="w-1.5 h-1.5 bg-slate-200 rounded-full mt-2 flex-shrink-0" />
                          {task}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                <h4 className="font-bold text-slate-900 mb-4 flex items-center gap-2 text-sm uppercase tracking-wider">
                  <Hammer className="w-4 h-4 text-orange-500" />
                  Needs
                </h4>
                <div className="space-y-4">
                  {actionPlan.resources.map((res, i) => (
                    <div key={i} className="flex justify-between text-sm">
                      <span className="text-slate-600">{res.item}</span>
                      <span className="font-bold text-slate-900">{res.estimatedCost}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Interactive Chat Section */}
      <div className="bg-white rounded-3xl border border-slate-100 shadow-xl overflow-hidden flex flex-col h-[500px] relative">
        <div className="bg-slate-900 p-6 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-emerald-500 p-2 rounded-lg">
              <MessageSquare className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="font-bold leading-tight">Interactive Strategy Consult</h3>
              <p className="text-xs text-slate-400">Ask specifics or critique the roadmap</p>
            </div>
          </div>
          
          {actionPlan && messages.length > 2 && (
            <button 
                onClick={handleRefinePlan}
                disabled={refiningPlan || isTyping}
                className="bg-emerald-500 hover:bg-emerald-400 text-white px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all shadow-lg disabled:opacity-50"
            >
                {refiningPlan ? <Loader2 className="w-3 h-3 animate-spin" /> : <RefreshCw className="w-3 h-3" />}
                Sync Roadmap
            </button>
          )}
        </div>

        <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-50/50">
          {messages.map((msg, i) => (
            <div key={i} className={`flex gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
              <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center border-2 ${
                msg.role === 'user' ? 'bg-slate-900 text-white border-slate-800' : 'bg-emerald-100 text-emerald-700 border-emerald-200'
              }`}>
                {msg.role === 'user' ? <User className="w-5 h-5" /> : <Bot className="w-5 h-5" />}
              </div>
              <div className={`max-w-[80%] p-4 rounded-2xl shadow-sm text-sm leading-relaxed ${
                msg.role === 'user' 
                  ? 'bg-slate-900 text-white rounded-tr-none' 
                  : 'bg-white text-slate-700 border border-slate-100 rounded-tl-none'
              }`}>
                <div className="prose prose-sm max-w-none">
                  <ReactMarkdown>{msg.text}</ReactMarkdown>
                </div>
              </div>
            </div>
          ))}
          {isTyping && !messages[messages.length - 1].text && (
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center border-2 border-emerald-200">
                <Bot className="w-5 h-5 text-emerald-700" />
              </div>
              <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-1">
                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-bounce" />
                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-bounce delay-75" />
                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-bounce delay-150" />
              </div>
            </div>
          )}
        </div>

        <form onSubmit={handleSendMessage} className="p-4 bg-white border-t border-slate-100">
          <div className="relative flex items-center">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Critique the roadmap..."
              className="w-full pl-6 pr-14 py-4 bg-slate-100 border-none rounded-2xl focus:ring-2 focus:ring-emerald-500 text-sm transition-all outline-none"
              disabled={isTyping}
            />
            <button
              type="submit"
              disabled={!inputValue.trim() || isTyping}
              className="absolute right-2 p-3 bg-slate-900 text-white rounded-xl hover:bg-slate-800 transition-colors disabled:opacity-50"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SolutionDetail;

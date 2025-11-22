import React, { useState, useEffect, useCallback } from 'react';
import SolarSystemView from './components/SolarSystemView';
import GalaxyView from './components/GalaxyView';
import ChatInterface from './components/ChatInterface';
import { LearningStage, ChatMessage } from './types';
import { STAGE_DESCRIPTIONS } from './constants';
import { initChatSession, sendMessageToGemini } from './services/geminiService';
import { Menu, Info, Rocket } from 'lucide-react';

const App: React.FC = () => {
  const [stage, setStage] = useState<LearningStage>(LearningStage.SOLAR_SYSTEM);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [loading, setLoading] = useState(false);
  const [apiKey, setApiKey] = useState<string>(process.env.API_KEY || ''); // Use env var if available
  const [apiKeyModalOpen, setApiKeyModalOpen] = useState(!process.env.API_KEY);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false); // For mobile

  // Initialize Chat
  const initializeAI = useCallback(async (key: string) => {
    try {
      setLoading(true);
      await initChatSession(key);
      
      // Initial greeting based on default stage
      const initialPrompt = "Teacher, please introduce yourself to the student and briefly explain what we will see in the solar system (Stage: SOLAR_SYSTEM). Be welcoming. Use Chinese.";
      const response = await sendMessageToGemini(initialPrompt);
      
      setMessages([{ role: 'model', text: response }]);
      setLoading(false);
    } catch (error) {
      console.error("Init error", error);
      setMessages([{ role: 'model', text: "初始化失败，请检查API Key。" }]);
      setLoading(false);
    }
  }, []);

  // Handle API Key input if not in env
  const handleApiKeySubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const key = formData.get('apiKey') as string;
    if (key) {
      setApiKey(key);
      setApiKeyModalOpen(false);
      initializeAI(key);
    }
  };

  // Handle auto-init if env var exists
  useEffect(() => {
    if (process.env.API_KEY) {
       initializeAI(process.env.API_KEY);
    }
  }, [initializeAI]);

  const handleStageChange = async (newStage: LearningStage) => {
    setStage(newStage);
    setIsSidebarOpen(false);
    
    const prompt = `[System: The user has moved to the learning stage: ${newStage}. Please briefly introduce this topic to the student based on the textbook content. Keep it concise.]`;
    
    // Add a system message to chat history (invisible to user logic, but good for context) 
    // Actually, we send it to Gemini to trigger a response
    setLoading(true);
    const response = await sendMessageToGemini(prompt);
    setMessages(prev => [...prev, { role: 'model', text: response }]);
    setLoading(false);
  };

  const handleUserMessage = async (text: string) => {
    setMessages(prev => [...prev, { role: 'user', text }]);
    setLoading(true);
    
    // Provide context about current stage
    const contextPrompt = `[Current Stage: ${stage}] User asks: ${text}`;
    
    const response = await sendMessageToGemini(contextPrompt);
    setMessages(prev => [...prev, { role: 'model', text: response }]);
    setLoading(false);
  };

  const handleObjectClick = async (name: string, type: 'planet' | 'star') => {
    // Notify Gemini user clicked something
    const hiddenPrompt = `[System: User clicked on ${name} (${type}). Please explain what this is in 2-3 sentences, relating it to the Solar System concept.]`;
    
    setLoading(true);
    const response = await sendMessageToGemini(hiddenPrompt);
    setMessages(prev => [...prev, { role: 'model', text: response }]);
    setLoading(false);
  };

  const renderStageContent = () => {
    switch (stage) {
      case LearningStage.SOLAR_SYSTEM:
        return <SolarSystemView onObjectClick={handleObjectClick} />;
      case LearningStage.MILKY_WAY:
        return <GalaxyView onLearnMore={() => handleUserMessage("银河系有多大？太阳系在银河系的哪里？")} />;
      default:
        return <SolarSystemView onObjectClick={handleObjectClick} />;
    }
  };

  if (apiKeyModalOpen) {
    return (
      <div className="fixed inset-0 bg-slate-900 flex items-center justify-center z-50 p-4">
        <div className="bg-slate-800 p-8 rounded-xl shadow-2xl max-w-md w-full border border-slate-700">
          <h2 className="text-2xl font-bold text-white mb-4 text-center">欢迎进入宇宙课堂</h2>
          <p className="text-slate-400 mb-6 text-center text-sm">请输入 Gemini API Key 以启动AI地理助教。</p>
          <form onSubmit={handleApiKeySubmit} className="space-y-4">
            <input 
              name="apiKey" 
              type="password" 
              placeholder="Paste your API Key here"
              className="w-full bg-slate-900 border border-slate-600 rounded p-3 text-white focus:ring-2 focus:ring-blue-500 outline-none"
              required
            />
            <button type="submit" className="w-full bg-blue-600 hover:bg-blue-500 text-white py-3 rounded font-bold transition">
              启动探索
            </button>
            <p className="text-xs text-slate-500 text-center mt-2">
              Key仅用于当前会话，不会被保存。
            </p>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen w-screen bg-slate-950 overflow-hidden flex-col md:flex-row">
      
      {/* Mobile Header */}
      <div className="md:hidden h-14 bg-slate-900 border-b border-slate-700 flex items-center justify-between px-4 z-20">
         <h1 className="text-white font-bold flex items-center gap-2"><Rocket size={18}/> 宇宙探索</h1>
         <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="text-white">
           <Menu />
         </button>
      </div>

      {/* Main Visual Area */}
      <div className="flex-1 relative h-[60vh] md:h-full">
        {renderStageContent()}
        
        {/* Navigation Overlay (Bottom Center) */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-10">
            <button
              onClick={() => handleStageChange(LearningStage.SOLAR_SYSTEM)}
              className={`px-4 py-2 rounded-full text-sm font-bold backdrop-blur-md border transition-all ${
                stage === LearningStage.SOLAR_SYSTEM 
                ? 'bg-blue-600/80 border-blue-400 text-white' 
                : 'bg-slate-800/60 border-slate-600 text-slate-300 hover:bg-slate-700'
              }`}
            >
              太阳系
            </button>
            <button
              onClick={() => handleStageChange(LearningStage.MILKY_WAY)}
              className={`px-4 py-2 rounded-full text-sm font-bold backdrop-blur-md border transition-all ${
                stage === LearningStage.MILKY_WAY 
                ? 'bg-purple-600/80 border-purple-400 text-white' 
                : 'bg-slate-800/60 border-slate-600 text-slate-300 hover:bg-slate-700'
              }`}
            >
              银河系
            </button>
        </div>
        
        {/* Info Badge */}
        <div className="absolute top-4 right-4 hidden md:block">
             <div className="flex items-center gap-2 px-3 py-1 bg-slate-800/50 rounded-full text-xs text-slate-400 border border-slate-700">
                <Info size={12} />
                <span>{STAGE_DESCRIPTIONS[stage]}</span>
             </div>
        </div>
      </div>

      {/* Sidebar / Chat Area */}
      <div 
        className={`
          fixed inset-0 z-30 bg-slate-900 md:static md:w-[400px] md:border-l md:border-slate-800 transition-transform duration-300
          ${isSidebarOpen ? 'translate-x-0' : 'translate-x-full md:translate-x-0'}
          top-[56px] md:top-0 h-[calc(100%-56px)] md:h-full
        `}
      >
         <ChatInterface 
            messages={messages} 
            onSendMessage={handleUserMessage} 
            loading={loading} 
         />
      </div>
    </div>
  );
};

export default App;

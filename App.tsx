import React from 'react';
import { Bot, Zap, BrainCircuit, MessageSquare } from 'lucide-react'; // Aggiunte icone necessarie per la Hero Section
import SkillStack from './components/SkillStack';
import ProjectsGrid from './components/ProjectsGrid';
import SoftSkills from './components/SoftSkills';
import Bio from './components/Bio';
import ChatBot from './components/ChatBot';
import CreativeSpot from './components/CreativeSpot';
import Contact from './components/Contact';

// --- DEFINIZIONE INTERNA DELLA HERO SECTION ---
// Definiamo il componente qui per evitare errori di importazione file
const HeroInternal: React.FC = () => {
  return (
    <section className="relative pt-24 pb-16 md:pt-32 md:pb-24 overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-techGreen/10 rounded-full blur-[100px]" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-indigo-900/20 rounded-full blur-[120px]" />
      </div>

      <div className="container mx-auto px-6 relative z-10 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slateBlue border border-techGreen/30 text-techGreen text-sm font-medium mb-6">
          <Zap size={16} />
          <span>AI Automation Architect & Workflow Strategist</span>
        </div>
        
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight">
          Il Futuro dell'AI, <span className="text-techGreen">Più Umano.</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-pearlGray/80 max-w-3xl mx-auto mb-8 leading-relaxed">
          Aiuto le aziende a trasformare processi manuali lenti in <span className="text-white font-semibold">ecosistemi digitali autonomi</span>. 
          Progetto architetture AI che non si limitano ad eseguire, ma prendono decisioni logiche.
        </p>

        {/* CTA for Chatbot */}
        <div className="flex justify-center items-center gap-2 mb-10 text-coolGray animate-pulse">
           <MessageSquare size={18} className="text-techGreen" />
           <p className="text-sm">Non sai da dove iniziare? <span className="text-techGreen font-semibold">Chiedi al mio Assistente AI in basso a destra!</span></p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto mt-4 text-left">
          <div className="p-6 bg-slateBlue/50 border border-slate-700 rounded-xl backdrop-blur-sm hover:border-techGreen/50 transition-colors">
            <Bot className="text-techGreen mb-4" size={32} />
            <h3 className="text-lg font-bold text-white mb-2">Workflow Orchestration</h3>
            <p className="text-coolGray text-sm">Eliminazione dei Silos e integrazione di stack frammentati per un'unica autostrada dati.</p>
          </div>
          <div className="p-6 bg-slateBlue/50 border border-slate-700 rounded-xl backdrop-blur-sm hover:border-techGreen/50 transition-colors">
            <BrainCircuit className="text-techGreen mb-4" size={32} />
            <h3 className="text-lg font-bold text-white mb-2">Agenti Cognitivi</h3>
            <p className="text-coolGray text-sm">Configurazione di forza lavoro digitale capace di valutare, decidere e agire.</p>
          </div>
          <div className="p-6 bg-slateBlue/50 border border-slate-700 rounded-xl backdrop-blur-sm hover:border-techGreen/50 transition-colors">
            <Zap className="text-techGreen mb-4" size={32} />
            <h3 className="text-lg font-bold text-white mb-2">ROI Tangibile</h3>
            <p className="text-coolGray text-sm">Focus su asset aziendali scalabili che riducono il carico operativo e gli errori umani.</p>
          </div>
        </div>
      </div>
    </section>
  );
};
// ----------------------------------------------

function App() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-deepBlue text-pearlGray font-sans selection:bg-techGreen/30 selection:text-white">
      {/* Navigation / Header */}
      <nav className="fixed top-0 w-full z-40 bg-deepBlue/80 backdrop-blur border-b border-slate-800">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-xl font-bold text-white tracking-tighter">
            Sabrina<span className="text-techGreen">.AI</span>
          </div>
          {/* Navigation Links */}
          <div className="flex gap-4 md:gap-6 text-sm font-medium text-coolGray overflow-x-auto">
            <button 
              onClick={() => scrollToSection('bio')} 
              className="hover:text-techGreen transition-colors whitespace-nowrap focus:outline-none"
            >
              Chi Sono
            </button>
            <button 
              onClick={() => scrollToSection('projects')} 
              className="hover:text-techGreen transition-colors whitespace-nowrap focus:outline-none"
            >
              Progetti
            </button>
            <button 
              onClick={() => scrollToSection('skills')} 
              className="hover:text-techGreen transition-colors whitespace-nowrap focus:outline-none"
            >
              Metodo
            </button>
            <button 
              onClick={() => scrollToSection('contact')} 
              className="hover:text-techGreen transition-colors whitespace-nowrap focus:outline-none"
            >
              Contatti
            </button>
          </div>
        </div>
      </nav>

      <main>
        {/* Usiamo il componente definito internamente */}
        <HeroInternal />
        
        <div id="bio" className="scroll-mt-24">
          <Bio />
        </div>

        <div id="projects" className="scroll-mt-24">
          <ProjectsGrid />
        </div>

        <CreativeSpot />

        <div id="skills" className="scroll-mt-24">
          <SkillStack />
        </div>
        
        <SoftSkills />

        <div id="contact" className="scroll-mt-24">
          <Contact />
        </div>
      </main>

      <footer className="bg-[#020617] border-t border-slate-800 py-8 text-center text-coolGray text-sm">
        <p>&copy; {new Date().getFullYear()} Sabrina Detommaso. Built with React & Gemini.</p>
      </footer>

      <ChatBot />
    </div>
  );
}

export default App;
import React from 'react';
import { Mail, Phone, ChevronDown, Github, Linkedin } from 'lucide-react';
import { PERSONAL_INFO } from '../constants';

const Hero: React.FC = () => {
  return (
    <section id="home" className="min-h-screen flex flex-col justify-center items-center relative overflow-hidden pt-16">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-cyan-500/10 rounded-full blur-[100px] animate-pulse-slow"></div>
        <div className="absolute bottom-[10%] right-[-5%] w-[30%] h-[30%] bg-blue-600/10 rounded-full blur-[100px] animate-pulse-slow delay-1000"></div>
      </div>

      <div className="container mx-auto px-6 text-center z-10 animate-fade-in-up">
        <div className="mb-6 inline-block">
          <span className="py-1 px-3 rounded-full bg-cyan-500/10 text-cyan-400 text-sm font-medium border border-cyan-500/20">
            Portfolio
          </span>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight text-white">
          Hello, I'm <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
            {PERSONAL_INFO.name}
          </span>
        </h1>

        <p className="text-xl md:text-2xl text-slate-400 mb-8 max-w-2xl mx-auto font-light">
          {PERSONAL_INFO.title}
        </p>

        <p className="text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed">
          {PERSONAL_INFO.objective}
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-4 mb-12">
          <a 
            href={`mailto:${PERSONAL_INFO.email}`} 
            className="flex items-center justify-center gap-2 px-6 py-3 bg-cyan-500 hover:bg-cyan-400 text-slate-900 font-bold rounded-lg transition-all transform hover:scale-105"
          >
            <Mail size={20} />
            Email Me
          </a>
          <a 
            href={`tel:${PERSONAL_INFO.phone}`}
            className="flex items-center justify-center gap-2 px-6 py-3 glass-card text-white hover:bg-slate-800 font-medium rounded-lg transition-all border border-slate-700"
          >
            <Phone size={20} />
            Call Me
          </a>
        </div>

        {/* Placeholder Social Links */}
        <div className="flex justify-center gap-6 text-slate-500">
          <a href="#" className="hover:text-cyan-400 transition-colors"><Github size={24} /></a>
          <a href="#" className="hover:text-cyan-400 transition-colors"><Linkedin size={24} /></a>
        </div>
      </div>

      <div className="absolute bottom-10 animate-bounce text-slate-500">
        <ChevronDown size={32} />
      </div>
    </section>
  );
};

export default Hero;
import React, { useState, useEffect } from 'react';
import { 
  Bug, 
  Brain, 
  Terminal, 
  ShieldAlert, 
  Award, 
  ChevronRight, 
  Mail, 
  Linkedin, 
  MapPin, 
  ExternalLink, 
  Menu, 
  X,
  FileCheck2,
  CheckCircle2,
  Workflow,
  Sparkles,
  Info,
  Sun,
  Moon
} from 'lucide-react';
import InteractiveQASimulator from './components/InteractiveQASimulator';
import ResearchVisualizer from './components/ResearchVisualizer';
import ProjectsTimeline from './components/ProjectsTimeline';
import SkillsSection from './components/SkillsSection';
import ContactSection from './components/ContactSection';

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('theme');
      if (saved) return saved === 'dark';
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  });

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  // Monitor header scroll triggers
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const element = document.getElementById(targetId);
    if (element) {
      setMobileMenuOpen(false);
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-800 font-sans selection:bg-blue-600/20 selection:text-blue-800">
      
      {/* FLOATING HEADER (Sticky Navigation menu) */}
      <header className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled 
          ? 'bg-white/95 backdrop-blur-md border-b border-slate-200/80 py-3 shadow-xs' 
          : 'bg-transparent py-5'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          
          {/* Logo / Monogram */}
          <a 
            href="#hero" 
            onClick={(e) => handleSmoothScroll(e, 'hero')}
            className="flex items-center gap-2 group cursor-pointer"
          >
            <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center text-white font-bold text-xs shrink-0 shadow-sm">
              MT
            </div>
            <div>
              <span className="font-display font-bold text-slate-800 tracking-tight text-sm uppercase">MOU AFROZ TONA</span>
              <span className="text-[10px] text-blue-600 font-mono block tracking-widest leading-none mt-0.5 uppercase font-bold">SQA & Data Engineering</span>
            </div>
          </a>

          {/* Desktop Nav Nodes */}
          <nav className="hidden md:flex items-center gap-7 text-xs font-semibold text-slate-500 uppercase tracking-widest">
            <a 
              href="#about" 
              onClick={(e) => handleSmoothScroll(e, 'about')}
              className="hover:text-blue-600 transition-colors"
            >
              About
            </a>
            <a 
              href="#skills" 
              onClick={(e) => handleSmoothScroll(e, 'skills')}
              className="hover:text-blue-600 transition-colors"
            >
              Skills
            </a>
            <a 
              href="#experience" 
              onClick={(e) => handleSmoothScroll(e, 'experience')}
              className="hover:text-blue-600 transition-colors"
            >
              Journey
            </a>
            <a 
              href="#interactive-qa" 
              onClick={(e) => handleSmoothScroll(e, 'interactive-qa')}
              className="hover:text-blue-600 transition-colors flex items-center gap-1.5"
            >
              <Bug className="w-3.5 h-3.5 text-blue-600" />
              <span>QA-Playroom</span>
            </a>
            <a 
              href="#research" 
              onClick={(e) => handleSmoothScroll(e, 'research')}
              className="hover:text-blue-600 transition-colors"
            >
              Research
            </a>
          </nav>

          {/* Call to action download or hire */}
          <div className="hidden md:flex items-center gap-3">
            {/* Theme Toggle Button */}
            <button
              onClick={() => setIsDark(!isDark)}
              className="p-2 border border-slate-200 hover:border-blue-450 bg-white/50 text-slate-600 hover:text-blue-600 rounded-lg cursor-pointer transition-all flex items-center justify-center dark:bg-slate-800/40"
              aria-label="Toggle visual theme"
              title={isDark ? "Activate Light Mode" : "Activate Dark Mode"}
            >
              {isDark ? <Sun className="w-4.5 h-4.5 text-amber-500 animate-[spin_10s_linear_infinite]" /> : <Moon className="w-4.5 h-4.5 text-blue-650" />}
            </button>
            <button
              onClick={() => setResumeModalOpen(true)}
              className="px-4 py-2 border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold rounded hover:border-slate-300 transition-all cursor-pointer flex items-center gap-1.5 uppercase tracking-wider shadow-2xs"
            >
              <FileCheck2 className="w-3.5 h-3.5 text-blue-600" /> Profile Abstract
            </button>
            <a 
              href="#contact" 
              onClick={(e) => handleSmoothScroll(e, 'contact')}
              className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded transition-colors uppercase tracking-wider shadow-xs"
            >
              Let's Connect
            </a>
          </div>

          {/* Handheld/Mobile toggler */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              onClick={() => setIsDark(!isDark)}
              className="p-2 border border-slate-200 bg-white text-slate-650 rounded-lg cursor-pointer flex items-center justify-center shadow-xs dark:bg-slate-800"
              title={isDark ? "Activate Light Mode" : "Activate Dark Mode"}
            >
              {isDark ? <Sun className="w-4.5 h-4.5 text-amber-500" /> : <Moon className="w-4.5 h-4.5 text-blue-600" />}
            </button>
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-500 hover:text-slate-800 rounded-lg border border-slate-200 bg-white shadow-xs cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>

        {/* Mobile menu panel dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-white border-b border-slate-200 py-6 px-4 space-y-4 shadow-xl animate-fade-in select-none">
            <div className="flex flex-col gap-4 font-mono text-xs uppercase tracking-wider">
              <a 
                href="#about" 
                onClick={(e) => handleSmoothScroll(e, 'about')}
                className="font-bold text-slate-600 hover:text-blue-600"
              >
                About Me
              </a>
              <a 
                href="#skills" 
                onClick={(e) => handleSmoothScroll(e, 'skills')}
                className="font-bold text-slate-600 hover:text-blue-600"
              >
                Skills & Tech
              </a>
              <a 
                href="#experience" 
                onClick={(e) => handleSmoothScroll(e, 'experience')}
                className="font-bold text-slate-600 hover:text-blue-600"
              >
                Experience Timeline
              </a>
              <a 
                href="#interactive-qa" 
                onClick={(e) => handleSmoothScroll(e, 'interactive-qa')}
                className="font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1.5"
              >
                <Bug className="w-4 h-4" /> QA Playroom
              </a>
              <a 
                href="#research" 
                onClick={(e) => handleSmoothScroll(e, 'research')}
                className="font-bold text-slate-600 hover:text-blue-600"
              >
                Academic Research CNN
              </a>
            </div>

            <div className="pt-4 border-t border-slate-200 flex flex-col gap-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  setResumeModalOpen(true);
                }}
                className="w-full py-2.5 bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-bold rounded text-center uppercase tracking-wider cursor-pointer"
              >
                📄 Resume Abstract
              </button>
              <a 
                href="#contact" 
                onClick={(e) => handleSmoothScroll(e, 'contact')}
                className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded text-center block uppercase tracking-wider shadow-xs"
              >
                Let's Connect
              </a>
            </div>

          </div>
        )}
      </header>

      {/* 1. HERO SECTION (Above the fold) */}
      <section id="hero" className="relative pt-36 pb-20 md:py-44 grid-bg overflow-hidden flex items-center min-h-[90vh]">
        
        {/* Soft glowing bubbles */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/5 rounded-full blur-3xl glow-animation pointer-events-none"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-slate-300/5 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative animate-fade-in">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left 7 Cols - Copy */}
            <div className="lg:col-span-7 space-y-6">
              
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 px-3 py-1 text-[11px] font-mono font-bold text-blue-600 bg-blue-50 border border-blue-200/50 rounded-full">
                  <Workflow className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: '6s' }} /> Software Quality Assurance (SQA)
                </span>
                <span className="inline-flex items-center gap-1 px-3 py-1 text-[11px] font-mono font-bold text-slate-600 bg-slate-100 border border-slate-200 rounded-full">
                  <Brain className="w-3.5 h-3.5 text-blue-600" /> Data Science Major
                </span>
              </div>

              {/* Headline */}
              <h1 className="text-4xl sm:text-5xl lg:text-5xl font-extrabold leading-tight tracking-tighter text-slate-900 font-sans">
                Precision Testing.<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Driven by Data.</span>
              </h1>

              {/* Sub-headline */}
              <p className="text-base sm:text-lg text-slate-600 font-sans leading-relaxed max-w-2xl">
                Bridging the gap between software reliability and analytical intelligence. I specialize in building bug-free architectures through rigorous QA methodologies and advanced data modeling.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a 
                  href="#interactive-qa" 
                  onClick={(e) => handleSmoothScroll(e, 'interactive-qa')}
                  className="px-6 py-3.5 bg-slate-900 hover:bg-blue-600 text-white text-xs font-bold rounded transition-colors uppercase tracking-wider flex items-center gap-2 cursor-pointer shadow-md"
                >
                  <Bug className="w-4 h-4 text-white" />
                  <span>View My Work (QA Playroom)</span>
                </a>

                <a 
                  href="#contact" 
                  onClick={(e) => handleSmoothScroll(e, 'contact')}
                  className="px-6 py-3.5 border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold rounded transition-all cursor-pointer uppercase tracking-wider shadow-2xs"
                >
                  Let's Connect
                </a>
              </div>

              {/* Quick credentials footer inside hero */}
              <div className="pt-6 border-t border-slate-200 flex flex-wrap gap-x-8 gap-y-3 text-xs text-slate-400 font-mono">
                <div>
                  EDUCATION: <span className="text-slate-600 font-bold uppercase">M.Sc. IT (JU) & B.Sc. SWE (DIU-Data Sci)</span>
                </div>
                <div>
                  FOCUS: <span className="text-slate-600 font-bold uppercase">Software Testing & Reliability</span>
                </div>
              </div>

            </div>

            {/* Right 5 Cols - Stunning Visual Component Container */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-sm rounded-[20px] bg-white border border-slate-200 p-6 shadow-md">
                <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 animate-ping"></div>
                <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-blue-600 border border-blue-400 flex items-center justify-center text-white font-mono text-xs font-bold">
                  ✓
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between items-center text-xs font-mono text-slate-400 border-b border-slate-100 pb-3 font-semibold uppercase tracking-wider">
                    <span>QUALITY CONTROL METRICS</span>
                    <span className="text-blue-600 font-bold">LIVE PROFILE</span>
                  </div>

                  {/* Diagnostic metrics */}
                  <div className="space-y-3">
                    <div className="p-3.5 bg-slate-50 border border-slate-100 rounded-xl shadow-xs">
                      <div className="text-[10px] text-slate-400 font-mono font-bold uppercase tracking-wider">CORE EXPERTISE AREA:</div>
                      <div className="text-sm font-bold text-slate-800 mt-0.5">Software Quality Assurance</div>
                      <div className="h-1.5 bg-slate-200 rounded-full mt-2 overflow-hidden">
                        <div className="h-full bg-blue-600 w-[95%]"></div>
                      </div>
                    </div>

                    <div className="p-3.5 bg-slate-50 border border-slate-100 rounded-xl shadow-xs">
                      <div className="text-[10px] text-slate-400 font-mono font-bold uppercase tracking-wider">DATA & INFERENCE MODALITY:</div>
                      <div className="text-sm font-bold text-slate-800 mt-0.5">Data Science & Deep CNNs</div>
                      <div className="h-1.5 bg-slate-200 rounded-full mt-2 overflow-hidden">
                        <div className="h-full bg-indigo-600 w-[90%]"></div>
                      </div>
                    </div>

                    <div className="p-3.5 bg-slate-50 border border-slate-100 rounded-xl shadow-xs">
                      <div className="text-[10px] text-slate-400 font-mono font-bold uppercase tracking-wider">AUTOMATED WORKFLOW SUITE:</div>
                      <div className="text-sm font-bold text-slate-800 mt-0.5">Jira, Postman & Python</div>
                      <div className="h-1.5 bg-slate-200 rounded-full mt-2 overflow-hidden">
                        <div className="h-full bg-slate-800 w-[88%]"></div>
                      </div>
                    </div>
                  </div>

                  {/* Micro CLI mock */}
                  <div className="bg-slate-900 rounded-xl p-3 border border-slate-800 font-mono text-[9px] text-slate-400 space-y-1">
                    <div className="flex justify-between text-blue-400">
                      <span>$ mou_afroz_tona --status</span>
                      <span>ACTIVE</span>
                    </div>
                    <div>&gt; Loading M.Sc. research models context...</div>
                    <div className="text-emerald-400">&gt; Brain MRI CNN Validation accuracy: 98.53% [PASS]</div>
                    <div className="text-emerald-400">&gt; Smartphone Sensor Gesture classification: 96.20% [PASS]</div>
                  </div>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 2. ABOUT ME SECTION */}
      <section id="about" className="py-22 bg-white border-t border-slate-200 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 animate-fade-in">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Visual Column (4 Cols) */}
            <div className="lg:col-span-4 flex flex-col justify-between h-full">
              <div className="space-y-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-mono font-bold text-blue-600 bg-blue-50 border border-blue-200 rounded-full">
                  <Info className="w-3.5 h-3.5" /> PROFESSIONAL PROFILE
                </span>
                
                <h2 className="text-3xl font-extrabold text-slate-900 leading-tight">
                  The Analytical <br />Mindset in <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Software QA</span>
                </h2>
                
                <p className="text-sm text-slate-600 font-sans leading-relaxed">
                  With a Masters in IT from JU and a background in Data Science, I approach software testing with an analytical mindset—ensuring that every edge case is captured and every dataset is optimized for performance.
                </p>
              </div>

              {/* Education list on sidebar */}
              <div className="mt-8 space-y-4 pt-8 border-t border-slate-100 font-mono text-xs">
                <div>
                  <div className="text-slate-400 uppercase font-bold tracking-wider">M.Sc. Information Technology</div>
                  <div className="text-slate-800 font-bold mt-1">Jahangirnagar University</div>
                  <div className="text-blue-600 mt-0.5">Final Grade: 3.52/4.0</div>
                </div>
                <div>
                  <div className="text-slate-400 uppercase font-bold tracking-wider">B.Sc. Software Engineering</div>
                  <div className="text-slate-800 font-bold mt-1">Daffodil International University (Data Sci)</div>
                  <div className="text-blue-600 mt-0.5">Final Grade: 3.59/4.0</div>
                </div>
              </div>

            </div>

            {/* Content Column (8 Cols) */}
            <div className="lg:col-span-8 bg-slate-50 p-6 sm:p-10 border border-slate-200 rounded-2xl relative space-y-6 shadow-xs">
              
              <p className="text-base sm:text-lg font-sans leading-relaxed text-slate-800">
                Hi, I'm <strong className="text-slate-900 font-bold">Mou Afroz Tona</strong>, an IT Professional and dedicated Software QA Engineer. My academic foundation in Software Engineering (DIU) and Master's in Information Technology (JU) equips me with a unique blend of development competence, predictive data analytics, and disciplined diagnostic testing capabilities.
              </p>

              <p className="text-sm sm:text-base font-sans leading-relaxed text-slate-600">
                During my professional engagements at <strong className="text-blue-600">Crusherslab Technology</strong> and <strong className="text-blue-600 font-semibold">DevXHub</strong>, I refined my expertise in manual testing workflows, validating API integrations via Postman, tracking system backlogs using Jira, and coordinating smoke/regression tests to ensure perfect software releases. 
              </p>

              <blockquote className="border-l-4 border-blue-600 bg-white p-5 rounded-r-xl italic text-slate-700 font-sans text-sm sm:text-base leading-relaxed border border-slate-200 shadow-2xs">
                "With a Masters in IT from JU and a background in Data Science, I approach software testing with an analytical mindset—ensuring that every edge case is captured and every dataset is optimized for performance."
              </blockquote>

              <p className="text-sm sm:text-base font-sans leading-relaxed text-slate-600">
                Beyond traditional SQA testing, my expertise includes programming in python and Java, developing light front-end software clients using React.js, compiling rich statistical reports in Power BI, and modeling CNN architectures to classify clinical imagery. I leverage this technical versatility to write articulate, highly actionable defect reports that save developers debugging cycle durations.
              </p>

              {/* Grid showing signature style */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-slate-200">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-bold text-slate-800 uppercase font-mono tracking-wider">Meticulous Bug Logging</h4>
                    <p className="text-xs text-slate-500 font-sans mt-1">Highly reproducible steps, accurate environments, log captures, and severity assignments in Jira.</p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-bold text-slate-800 uppercase font-mono tracking-wider">Data-Driven Approach</h4>
                    <p className="text-xs text-slate-500 font-sans mt-1">Utilizing advanced Python formulas, Excel indexes, and Power BI summaries to report QA release fitness scores.</p>
                  </div>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* 3. CORE EXPERTISE & SKILLS */}
      <SkillsSection />

      {/* 4. EXPERIENCE & PROJECTS TIMELINE */}
      <ProjectsTimeline />

      {/* INTERACTIVE PLAYROOM (Interactive SQA simulator) */}
      <InteractiveQASimulator />

      {/* ACADEMIC RESEARCH (EEG, CNNs Brain Tumors MRI classifications) */}
      <ResearchVisualizer />

      {/* 5 & 6. AWARDS, SUMMITS, CONTACT & FOOTER */}
      <ContactSection />

      {/* RESUME ABSTRACT MODAL */}
      {resumeModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm select-none">
          <div className="bg-white border border-slate-200 rounded-3xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl p-6 sm:p-8 relative">
            
            <button 
              onClick={() => setResumeModalOpen(false)}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-800 rounded-lg border border-slate-200 bg-slate-50 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Profile Monogram */}
            <div className="flex items-center gap-3.5 border-b border-slate-100 pb-5 mb-6">
              <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center font-display font-black text-white text-xl shadow-md shrink-0">
                MT
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-905 font-display uppercase tracking-tight">Mou Afroz Tona</h3>
                <p className="text-xs text-slate-500 font-mono uppercase tracking-wider">SOFTWARE QUALITY ASSURANCE PROFESSIONAL</p>
                <p className="text-[11px] text-blue-600 font-mono mt-0.5 font-bold">
                  Email: <a href="mailto:mouafroz.swe@gmail.com" className="hover:underline transition-all">mouafroz.swe@gmail.com</a>
                </p>
              </div>
            </div>

            {/* Abstract Body */}
            <div className="space-y-6 text-xs sm:text-sm text-slate-600 font-sans">
              
              {/* Summary */}
              <div>
                <h4 className="text-xs font-bold text-blue-600 uppercase font-mono tracking-wider mb-2">Executive Summary</h4>
                <p className="leading-relaxed text-slate-500">
                  Disciplined Quality Assurance engineer holding M.Sc. in IT and B.Sc. in Software Engineering (Major: Data Science). Proven capability in manual software testing workflows, Postman API inspections, Jira defect indices, and implementing robust deep learning research modules. 
                </p>
              </div>

              {/* Education Grid */}
              <div>
                <h4 className="text-xs font-bold text-blue-600 uppercase font-mono tracking-wider mb-2">Formal Academic Background</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-slate-50 p-4.5 rounded-xl border border-slate-200">
                    <div className="font-bold text-slate-800">M.Sc. Information and Technology</div>
                    <div className="text-slate-500 text-xs mt-1">Jahangirnagar University (JU)</div>
                    <div className="text-blue-600 font-bold font-mono text-xs mt-1.5">Grade: 3.52 / 4.00</div>
                  </div>
                  <div className="bg-slate-50 p-4.5 rounded-xl border border-slate-200">
                    <div className="font-bold text-slate-800">B.Sc. Software Engineering (Data Science)</div>
                    <div className="text-slate-500 text-xs mt-1">Daffodil International University (DIU)</div>
                    <div className="text-blue-600 font-bold font-mono text-xs mt-1.5">Grade: 3.59 / 4.00 (Honors)</div>
                  </div>
                </div>
              </div>

              {/* Tech Summary */}
              <div>
                <h4 className="text-xs font-bold text-blue-600 uppercase font-mono tracking-wider mb-2">Core Tools Inventory</h4>
                <div className="flex flex-wrap gap-2">
                  {['Jira Bug Tracker', 'Postman API Testing', 'Python (TensorFlow, SciPy)', 'Java', 'React.js', 'Excel Pivot Tables', 'Git Core', 'Power BI Dashboarding'].map((it, idx) => (
                    <span key={idx} className="px-2.5 py-1 bg-slate-50 border border-slate-200 rounded font-mono text-xs text-slate-700 font-medium whitespace-nowrap">
                      {it}
                    </span>
                  ))}
                </div>
              </div>

              {/* Highlight Publications */}
              <div>
                <h4 className="text-xs font-bold text-blue-600 uppercase font-mono tracking-wider mb-2">Key Research Contributions</h4>
                <div className="space-y-2 text-xs font-sans text-slate-500">
                  <div className="flex items-start gap-2">
                    <span className="text-blue-600 mt-1 font-bold">•</span>
                    <span><strong>M.Sc. Thesis:</strong> Enhanced CNN Classifier for Pituitary, Meningioma and Glioma Tumor diagnostics from raw MRI records. (98.53% validated precision accuracy)</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-blue-600 mt-1 font-bold">•</span>
                    <span><strong>B.Sc. Thesis:</strong> Smartphone Butterworth bandfiltering processing + RNN classifiers mapping consumer activities. (96.20% precision score)</span>
                  </div>
                </div>
              </div>

            </div>

            {/* Footer triggers inside modal */}
            <div className="mt-8 pt-5 border-t border-slate-100 flex justify-end gap-3 font-mono text-xs">
              <button 
                onClick={() => setResumeModalOpen(false)}
                className="px-4.5 py-2 hover:bg-slate-50 text-slate-500 hover:text-slate-800 rounded-lg cursor-pointer"
              >
                Close Profile
              </button>
              <a 
                href="mailto:mouafroz.swe@gmail.com"
                className="px-4.5 py-2 bg-slate-900 hover:bg-blue-600 text-white font-bold rounded uppercase transition-colors"
              >
                Hire SQA Engineer
              </a>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}

import React, { useState } from 'react';
import { 
  Bug, 
  Code2, 
  LineChart, 
  Wrench, 
  CheckCircle2, 
  Terminal,
  Server,
  Star
} from 'lucide-react';
import { Skill } from '../types';

export default function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState<'all' | 'qa' | 'dev' | 'tools'>('all');

  const skillsData: Skill[] = [
    // SQA
    {
      name: 'Manual Software Testing',
      category: 'qa',
      rating: 5,
      description: 'Extensive hand-crafting of structured test plans, comprehensive defect log books, positive/negative test paradigms, and sanity checks.'
    },
    {
      name: 'Jira Defect Management',
      category: 'qa',
      rating: 5,
      description: 'Proficient in writing crisp bug reports, severity classifications, structuring custom backlogs, and running agile sprints in Jira.'
    },
    {
      name: 'API Testing (Postman)',
      category: 'qa',
      rating: 5,
      description: 'Creating robust HTTP endpoint suites, automating endpoint responses, validating status codes, headers, and parsing JSON payloads.'
    },
    {
      name: 'SQL Database Verification',
      category: 'qa',
      rating: 4,
      description: 'Writing targeted SELECT queries, performing direct schema validations, and integrity checks on database records.'
    },

    // Development & languages
    {
      name: 'Python',
      category: 'dev',
      rating: 5,
      description: 'Core backbone language used for deep learning model crafting (TensorFlow, Keras), signal Butterworth filtering, and scripts automation.'
    },
    {
      name: 'Java',
      category: 'dev',
      rating: 4,
      description: 'Strong OOP foundations for modular design, clean code architecture, and testing enterprise codebase structures.'
    },
    {
      name: 'React.js / Frontend',
      category: 'dev',
      rating: 4,
      description: 'Building sleek responsive custom software clients, handling UI state, and ensuring polished visual quality assurances (QA).'
    },
    {
      name: 'Power BI Analytics',
      category: 'dev',
      rating: 4,
      description: 'Synthesizing structured analytics reports, interactive data cards, and trend line charts to drive business/research decisions.'
    },

    // Tools & platforms
    {
      name: 'Git Version Control',
      category: 'tools',
      rating: 5,
      description: 'Expert branch branching strategies, pull request code reviews, conflict resolutions, and local repository synchronization.'
    },
    {
      name: 'Firebase Integration',
      category: 'tools',
      rating: 4,
      description: 'Integrating real-time Firestore database architectures, authentication endpoints, and simple cloud functions.'
    },
    {
      name: 'LaTeX Typesetting',
      category: 'tools',
      rating: 5,
      description: 'Typesetting peer-review academic publications, theses documents, and complex formula equations elegantly.'
    },
    {
      name: 'Excel Automation / Reporting',
      category: 'tools',
      rating: 5,
      description: 'Utilizing sophisticated sorting, pivot tables, and statistical calculators to index manual bug lists and metrics.'
    }
  ];

  const filteredSkills = activeCategory === 'all' 
    ? skillsData 
    : skillsData.filter(s => s.category === activeCategory);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'qa': return <Bug className="w-4 h-4 text-blue-600" />;
      case 'dev': return <Code2 className="w-4 h-4 text-indigo-600" />;
      case 'tools': return <Wrench className="w-4 h-4 text-slate-600" />;
      default: return <CheckCircle2 className="w-4 h-4 text-slate-500" />;
    }
  };

  const getCategoryThemeColor = (category: string) => {
    switch (category) {
      case 'qa': return 'border-blue-200/80 hover:border-blue-400 bg-white hover:shadow-md';
      case 'dev': return 'border-indigo-200/80 hover:border-indigo-400 bg-white hover:shadow-md';
      case 'tools': return 'border-slate-200 hover:border-slate-300 bg-white hover:shadow-md';
      default: return 'border-slate-200 bg-white';
    }
  };

  return (
    <section id="skills" className="py-20 bg-[#f8fafc] border-y border-slate-200/85 grid-bg relative overflow-hidden">
      <div className="absolute top-1/4 left-1/3 w-80 h-80 bg-blue-600/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 animate-fade-in">
        
        {/* Heading Section */}
        <div className="mb-14 text-center max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-mono font-bold text-blue-600 bg-blue-50 border border-blue-200/50 rounded-full mb-4">
            <Star className="w-3.5 h-3.5" /> CAPABILITIES STACK
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-slate-900 mb-4">
            A Multi-Disciplinary <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Skill Inventory</span>
          </h2>
          <p className="text-slate-600 font-sans text-base">
            Bridging analytical precision in Software Testing with functional engineering paradigms from Computer Science and Data Science.
          </p>
        </div>

        {/* Categories Tab Selector */}
        <div className="flex flex-wrap justify-center mb-10 gap-2">
          {['all', 'qa', 'dev', 'tools'].map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat as any)}
              className={`px-4.5 py-2 rounded-xl text-xs sm:text-sm font-display font-bold border transition-all cursor-pointer ${
                activeCategory === cat
                  ? 'bg-blue-600 text-white border-blue-600 shadow-md'
                  : 'bg-white border-slate-200 text-slate-600 hover:text-slate-800 hover:bg-slate-50'
              }`}
            >
              {cat === 'all' && 'All Expertises'}
              {cat === 'qa' && 'Software QA & Testing'}
              {cat === 'dev' && 'Development & Data Science'}
              {cat === 'tools' && 'Key Research Tools'}
            </button>
          ))}
        </div>

        {/* Skill Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filteredSkills.map((skill, index) => {
            const cardTheme = getCategoryThemeColor(skill.category);
            return (
              <div
                key={index}
                className={`border rounded-2xl p-5.5 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 shadow-xs ${cardTheme}`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="p-2 bg-slate-50 rounded-xl border border-slate-100 flex-shrink-0 shadow-3xs">
                      {getCategoryIcon(skill.category)}
                    </span>
                    <div className="flex items-center gap-1.5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <div 
                          key={i} 
                          className={`w-1.5 h-1.5 rounded-full ${
                            i < skill.rating 
                              ? skill.category === 'qa' 
                                ? 'bg-blue-600' 
                                : skill.category === 'dev' 
                                  ? 'bg-indigo-600' 
                                  : 'bg-slate-600'
                              : 'bg-slate-200'
                          }`}
                        ></div>
                      ))}
                    </div>
                  </div>

                  <h3 className="text-base font-bold text-slate-850 mb-2 font-sans tracking-tight">
                    {skill.name}
                  </h3>
                  
                  <p className="text-xs text-slate-500 leading-relaxed font-sans">
                    {skill.description}
                  </p>
                </div>

                <div className="mt-5.5 pt-3 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest font-semibold">
                    Category:
                  </span>
                  <span className={`text-[10px] font-mono font-bold uppercase tracking-wider ${
                    skill.category === 'qa' 
                      ? 'text-blue-600' 
                      : skill.category === 'dev' 
                        ? 'text-indigo-600' 
                        : 'text-slate-500'
                  }`}>
                    {skill.category === 'qa' && 'Software SQA'}
                    {skill.category === 'dev' && 'Core Dev'}
                    {skill.category === 'tools' && 'Platforms'}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

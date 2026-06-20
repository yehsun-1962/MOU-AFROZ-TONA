import React, { useState } from 'react';
import { 
  Briefcase, 
  GraduationCap, 
  Calendar, 
  MapPin, 
  ChevronRight, 
  Sparkles,
  Link,
  Award
} from 'lucide-react';
import { ExperienceItem } from '../types';

export default function ProjectsTimeline() {
  const [activeTab, setActiveTab] = useState<'all' | 'work' | 'education'>('all');

  const experience: ExperienceItem[] = [
    {
      id: 'EXP-01',
      role: 'Quality Assurance Engineer',
      company: 'Crusherslab Technology',
      period: '2024 - Present',
      type: 'professional',
      description: [
        'Organized systematic software quality processes involving direct manual verification cycles, regression, and validation sweeps on web structures.',
        'Wrote robust smoke test checklists to protect production systems against major release breaking errors.',
        'Validated UI element alignments, user signup parameters, browser compatibility matrices, and mobile viewport adaptability.',
        'Assisted software development engineers in reproducing complex front-end and browser layout glitches.'
      ],
      skillsUsed: ['Smoke Testing', 'Regression Verification', 'Manual Testing', 'Cross-browser Compatibility', 'UI/UX Polish'],
      achievements: [
        'Maintained defect escape levels below 4% on multi-scale dashboard deployments.',
        'Coordinated with UI design team to refine visual element alignment procedures.'
      ]
    },
    {
      id: 'EXP-02',
      role: 'SQA / Software Tester',
      company: 'DevXHub',
      period: '2022 - 2023',
      type: 'professional',
      description: [
        'Composed thorough manual Test Plans and Test Scenarios outlining functional verification coordinates for micro-service integrations.',
        'Performed robust API schema testing via Postman to check JSON payload integrations, return status values, and database record mappings.',
        'Tracked internal developer defect lifecycles directly using Jira, logging reproducible steps, crash environments, and hotfix validation states.',
        'Participated heavily in product backlog grooming sessions, providing QA hazard estimates and duration forecasts.'
      ],
      skillsUsed: ['Jira / Backlog Management', 'Postman API Suite', 'Integration Testing', 'Test Scenarios generation', 'Agile Scrum'],
      achievements: [
        'Discovered and filed over 120 validated defects in Jira, improving system reliability by 24% before beta releases.',
        'Pioneered structured Test Scenario indexing templates in Excel, reducing regression test duration by 35%.'
      ]
    },
    {
      id: 'EDU-01',
      role: 'M.Sc. in Information and Technology',
      company: 'Jahangirnagar University (JU)',
      period: 'Graduated with Distinction',
      type: 'academic',
      description: [
        'Acquired comprehensive analytical master’s training covering database architecture design, networking safeguards, and software risk controls.',
        'Thesis Focus: "MRI-Based Brain Tumor Classification Using Custom Deep Convolutional Neural Networks (CNNs)" — automated Glioma and Meningioma indexing from raw clinical datasets.'
      ],
      skillsUsed: ['Deep Learning', 'Computer Vision/CNNs', 'Database Engineering', 'Python', 'Research Publishing'],
      achievements: [
        'Final Cumulative Grade: 3.52 / 4.00',
        'Model hit a stellar 98.53% validation accuracy using custom hyperparameters configurations.'
      ]
    },
    {
      id: 'EDU-02',
      role: 'B.Sc. in Software Engineering (Major: Data Science)',
      company: 'Daffodil International University (DIU)',
      period: 'Graduated with Honors',
      type: 'academic',
      description: [
        'Acquired extensive foundations in core object-oriented software patterns, system engineering lifecycles, and predictive analytics pipelines.',
        'Thesis Focus: "Smartphone Sensory Sensor Activity Posture Classifier" — built neural classifiers decoding real-time 3-axis accelerometer and gyro frequency logs.'
      ],
      skillsUsed: ['Software Architecture', 'Data Science', 'Machine Learning / Posture recognition', 'Java / OOP', 'Signal Processing'],
      achievements: [
        'Final Cumulative Grade: 3.59 / 4.00 (High honors list)',
        'Successfully deployed light ML model structures to classify postures walking and static with low processor latency.'
      ]
    }
  ];

  const filteredItems = experience.filter(item => {
    if (activeTab === 'all') return true;
    if (activeTab === 'work') return item.type === 'professional';
    return item.type === 'academic';
  });

  return (
    <section id="experience" className="py-20 bg-white border-t border-slate-200 relative overflow-hidden">
      <div className="absolute top-1/3 left-10 w-96 h-96 bg-blue-600/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-14 text-center max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-mono font-bold text-blue-600 bg-blue-50 border border-blue-200 rounded-full mb-4">
            <Briefcase className="w-3.5 h-3.5" /> CAREER TIMELINE & FOUNDATIONS
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-slate-900 mb-4">
            Professional Experience & <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Academic Milestones</span>
          </h2>
          <p className="text-slate-600 font-sans text-base">
            Track my timeline showing how specialized industry testing practices at companies like Crusherslab and DevXHub are backstopped by solid degrees in Software Engineering and Information Technology.
          </p>
        </div>

        {/* Tab Buttons */}
        <div className="flex justify-center mb-12 gap-2">
          {['all', 'work', 'education'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab as any)}
              className={`px-4.5 py-2.5 rounded-xl text-xs sm:text-sm font-display font-bold border transition-all cursor-pointer ${
                activeTab === tab
                  ? 'bg-blue-600 text-white border-blue-600 shadow-md'
                  : 'bg-white border-slate-200 text-slate-600 hover:text-slate-800 hover:bg-slate-50'
              }`}
            >
              {tab === 'all' && 'Entire Journey'}
              {tab === 'work' && 'SQA Experience'}
              {tab === 'education' && 'Academic History'}
            </button>
          ))}
        </div>

        {/* Vertical Timeline Tree */}
        <div className="relative max-w-4xl mx-auto">
          
          {/* Timeline Center Line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-slate-200"></div>

          {/* Timeline Blocks */}
          <div className="space-y-12">
            {filteredItems.map((item, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <div 
                  key={item.id}
                  className={`flex flex-col md:flex-row relative items-start md:items-center ${
                    isEven ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  
                  {/* Timeline Badge Dot */}
                  <div className="absolute left-6 md:left-1/2 -translate-x-1/2 z-10 flex items-center justify-center w-8 h-8 rounded-full border border-slate-200 bg-white text-blue-600 shadow-sm">
                    {item.type === 'professional' ? (
                      <Briefcase className="w-3.5 h-3.5" />
                    ) : (
                      <GraduationCap className="w-3.5 h-3.5" />
                    )}
                  </div>

                  {/* Empty space placeholder for widescreen layour (50%) */}
                  <div className="hidden md:block md:w-1/2"></div>

                  {/* Actual Card Body on other 50% */}
                  <div className="w-full md:w-1/2 pl-12 md:pl-0 md:px-8">
                    <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-7 transition-all duration-300 hover:border-blue-400 hover:bg-white shadow-xs relative group">
                      
                      {/* Floating marker bar */}
                      <div className="absolute top-6 -left-[1.5px] md:-left-px group-hover:bg-blue-600 w-[3px] h-10 bg-transparent transition-colors duration-300 rounded"></div>

                      {/* Period element */}
                      <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-blue-600 mb-3 bg-blue-50 w-fit px-2.5 py-1 rounded border border-blue-200/50">
                        <Calendar className="w-3 h-3" />
                        <span>{item.period}</span>
                      </div>

                      <h3 className="text-lg font-bold text-slate-900 mb-1 leading-tight font-sans">
                        {item.role}
                      </h3>
                      
                      <div className="text-sm font-semibold text-slate-500 mb-4 flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-slate-400" />
                        <span>{item.company}</span>
                      </div>

                      {/* Main Paragraph List */}
                      <ul className="mb-5 space-y-2 text-xs sm:text-sm text-slate-600 leading-relaxed font-sans">
                        {item.description.map((desc, dIdx) => (
                          <li key={dIdx} className="flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-blue-600/70 flex-shrink-0 mt-2"></span>
                            <span>{desc}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Key achievements block */}
                      {item.achievements && item.achievements.length > 0 && (
                        <div className="mb-5 bg-white border border-slate-200 rounded-xl p-3.5 shadow-3xs">
                          <h4 className="text-[11px] font-mono text-blue-600 font-bold uppercase tracking-wider mb-2 flex items-center gap-1">
                            <Award className="w-3.5 h-3.5" /> CORE ACHIEVEMENTS
                          </h4>
                          <ul className="space-y-1.5 text-xs text-slate-600 font-sans">
                            {item.achievements.map((ach, aIdx) => (
                              <li key={aIdx} className="flex items-start gap-1.5">
                                <span className="text-blue-600 font-bold">✓</span>
                                <span>{ach}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {/* Tech stack badge list */}
                      <div className="flex flex-wrap gap-1.5 pt-4.5 border-t border-slate-200/60">
                        {item.skillsUsed.map((sk, sIdx) => (
                          <span 
                            key={sIdx} 
                            className="text-[10px] font-mono px-2.5 py-0.5 rounded bg-white text-slate-600 border border-slate-200 font-semibold"
                          >
                            {sk}
                          </span>
                        ))}
                      </div>

                    </div>
                  </div>

                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}

import React, { useState, useEffect } from 'react';
import { 
  Mail, 
  Linkedin, 
  MapPin, 
  Award, 
  FileCheck2, 
  CheckCircle, 
  User, 
  Sparkles, 
  Github, 
  Send,
  MessageSquare,
  Globe,
  Trash2
} from 'lucide-react';
import { FormSubmission } from '../types';

export default function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('recruiter');
  const [message, setMessage] = useState('');
  const [submissions, setSubmissions] = useState<FormSubmission[]>([]);
  const [formSuccess, setFormSuccess] = useState(false);
  const [isCopying, setIsCopying] = useState(false);

  // Load submissions from localStorage on init
  useEffect(() => {
    try {
      const stored = localStorage.getItem('tona-qa-submissions');
      if (stored) {
        setSubmissions(JSON.parse(stored));
      }
    } catch (e) {
      console.error('Error loading submissions', e);
    }
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('mouafroz.swe@gmail.com');
    setIsCopying(true);
    setTimeout(() => setIsCopying(false), 2000);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;

    const newSub: FormSubmission = {
      id: `SUB-${Date.now()}`,
      name,
      email,
      role,
      message,
      timestamp: new Date().toLocaleString()
    };

    const updated = [newSub, ...submissions];
    setSubmissions(updated);
    localStorage.setItem('tona-qa-submissions', JSON.stringify(updated));

    // Reset states
    setName('');
    setEmail('');
    setRole('recruiter');
    setMessage('');
    setFormSuccess(true);
    
    setTimeout(() => setFormSuccess(false), 3500);
  };

  const handleDeleteSubmission = (id: string) => {
    const updated = submissions.filter(sub => sub.id !== id);
    setSubmissions(updated);
    localStorage.setItem('tona-qa-submissions', JSON.stringify(updated));
  };

  return (
    <section id="contact" className="py-20 bg-slate-50 border-t border-slate-205 grid-bg relative overflow-hidden">
      <div className="absolute bottom-0 right-10 w-96 h-96 bg-blue-600/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="mb-14 text-center max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-mono font-bold text-blue-600 bg-blue-50 border border-blue-200 rounded-full mb-4">
            <MessageSquare className="w-3.5 h-3.5" /> RECRUITMENT GATEWAY
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-slate-900 mb-4 animate-fade-in">
            Let’s Build Something <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Reliable & Resilient</span>
          </h2>
          <p className="text-slate-600 font-sans text-base">
            I am available for permanent, contract, or advisory Software Quality Assurance (SQA) Engineer & Testing consultant roles globally. Complete the communications node below to log your inquiry.
          </p>
        </div>

        {/* Inner Grid layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
          
          {/* Contact Details & Links Column (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Primary Details Card */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs">
              <h3 className="text-sm font-mono font-bold text-slate-400 uppercase tracking-widest mb-5">CONNECTIVITY INTERFACE</h3>
              
              <div className="space-y-4">
                
                {/* Email item */}
                <div className="flex items-start gap-3.5 p-3.5 bg-slate-50 border border-slate-200/60 rounded-xl hover:border-blue-400 group transition-all">
                  <div className="p-2.5 bg-blue-50 border border-blue-105 rounded-lg text-blue-600 transition-colors">
                    <Mail className="w-4.5 h-4.5" />
                  </div>
                  <div className="flex-grow min-w-0">
                    <div className="text-[10px] font-mono text-slate-400 uppercase leading-none font-bold">Mailbox Direct</div>
                    <div className="text-sm font-bold text-slate-800 mt-1.5 truncate">mouafroz.swe@gmail.com</div>
                    <div className="flex items-center gap-2.5 mt-1.5 flex-wrap">
                      <a 
                        href="mailto:mouafroz.swe@gmail.com"
                        className="text-xs text-blue-600 font-semibold hover:underline hover:text-blue-700 flex items-center gap-0.5"
                      >
                        ✉ Send Email
                      </a>
                      <span className="text-slate-350">|</span>
                      <button 
                        onClick={handleCopyEmail}
                        className="text-[11px] font-mono text-slate-500 hover:text-blue-600 cursor-pointer flex items-center gap-1 shrink-0 transition-colors"
                      >
                        {isCopying ? '✓ Copied Address!' : '📋 Copy Address'}
                      </button>
                    </div>
                  </div>
                </div>

                {/* WhatsApp Connection Node */}
                <a 
                  href="https://wa.me/8801797916462" 
                  target="_blank" 
                  referrerPolicy="no-referrer"
                  className="flex items-start gap-3.5 p-3.5 bg-slate-50 border border-slate-200/60 rounded-xl hover:border-emerald-500 group transition-all"
                >
                  <div className="p-2.5 bg-emerald-50 border border-emerald-100 rounded-lg text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                    <svg viewBox="0 0 24 24" className="w-4.5 h-4.5 fill-current" xmlns="http://www.w3.org/2000/svg">
                      <path d="M12.004 0C5.378 0 .004 5.374.004 12c0 2.115.55 4.103 1.597 5.91L.004 24l6.23-1.635A11.902 11.902 0 0012.004 24c6.626 0 12-5.374 12-12s-5.374-12-12-12zm6.275 16.99c-.27.76-1.583 1.393-2.185 1.464-.543.064-1.25.107-3.616-.87-3.03-1.252-4.985-4.333-5.136-4.536-.15-.203-1.22-1.623-1.22-3.1 0-1.478.775-2.2 1.053-2.493.28-.293.61-.365.814-.365.203 0 .407.004.582.012.181.008.423-.072.664.51.245.594.834 2.036.906 2.181.072.146.12.316.02.515-.101.199-.151.32-.301.493-.151.173-.316.388-.452.52-.15.147-.309.309-.132.613.177.301.784 1.293 1.684 2.095.9.802 1.658 1.051 1.959 1.175.301.124.478.106.658-.1.18-.207.775-.9.982-1.21.206-.31.413-.259.694-.15.282.106 1.785.84 2.094.994.31.155.517.23.593.36.076.132.076.766-.195 1.526z"/>
                    </svg>
                  </div>
                  <div>
                    <div className="text-[10px] font-mono text-emerald-600 uppercase leading-none font-bold">WhatsApp Direct Connection</div>
                    <div className="text-sm font-bold text-slate-850 mt-1.5 flex items-center gap-1 group-hover:text-emerald-600">
                      <span>(+880) 1797916462</span>
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                    </div>
                    <span className="text-xs text-slate-500 font-sans block mt-1">Chat or call directly on WhatsApp for agile responses.</span>
                  </div>
                </a>

                {/* Linkedin Connection node */}
                <a 
                  href="https://www.linkedin.com/in/mouafroz/" 
                  target="_blank" 
                  referrerPolicy="no-referrer"
                  className="flex items-start gap-3.5 p-3.5 bg-slate-50 border border-slate-200/60 rounded-xl hover:border-blue-400 group transition-all"
                >
                  <div className="p-2.5 bg-blue-50 border border-blue-105 rounded-lg text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    <Linkedin className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <div className="text-[10px] font-mono text-slate-400 uppercase leading-none font-bold">LinkedIn Business Node</div>
                    <div className="text-sm font-bold text-slate-850 mt-1.5 flex items-center gap-1 group-hover:text-blue-600">
                      <span>Mou Afroz Tona</span>
                      <Globe className="w-3.5 h-3.5 opacity-60" />
                    </div>
                    <span className="text-xs text-slate-500 font-sans block mt-1">Join my SQA & deep learning updates circle.</span>
                  </div>
                </a>

                {/* Map Location */}
                <div className="flex items-start gap-3.5 p-3.5 bg-slate-50 border border-slate-200/60 rounded-xl">
                  <div className="p-2.5 bg-slate-100 border border-slate-150 rounded-lg text-slate-650">
                    <MapPin className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <div className="text-[10px] font-mono text-slate-400 uppercase leading-none font-bold">Location Coordinate</div>
                    <div className="text-sm font-bold text-slate-850 mt-1.5">Dhaka, Bangladesh</div>
                    <span className="text-xs text-slate-500 font-sans block mt-1">Available for onsite or remote contracts in agile layouts.</span>
                  </div>
                </div>

              </div>
            </div>

            {/* Micro quote card */}
            <div className="bg-gradient-to-tr from-blue-600 to-indigo-650 rounded-2xl p-6 text-white shadow-md relative overflow-hidden group">
              <div className="absolute -right-6 -bottom-6 w-24 h-24 bg-white/10 rounded-full blur-xl pointer-events-none"></div>
              <h3 className="text-lg font-bold font-display uppercase tracking-tight mb-2">Quality Statement</h3>
              <p className="text-xs text-blue-100 font-sans leading-relaxed italic">
                "Finding bugs is easy; structural quality assurance is the methodical art of defending user expectations. Let's make sure your products deployment starts with zero regression regressions!"
              </p>
              <div className="mt-4 text-[10px] uppercase font-mono tracking-widest text-[#93c5fd]">
                - MOU AFROZ TONA, SQA
              </div>
            </div>

          </div>

          {/* Form Column (7 cols) */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xs">
              <h3 className="text-sm font-mono font-bold text-slate-400 uppercase tracking-widest mb-6">TRANSMIT DIRECT MESSAGE</h3>

              {formSuccess && (
                <div className="mb-6 p-4 bg-emerald-50 border border-emerald-200 text-emerald-850 rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-2 shadow-2xs">
                  <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" />
                  <span>Success: Your secure message has been successfully logged into localhost memory index! See live sub-indices checklist load below.</span>
                </div>
              )}

              <form onSubmit={handleFormSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] uppercase font-mono font-bold text-slate-450 mb-1.5">First / Company Name</label>
                    <input 
                      type="text" 
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Alice Smith"
                      className="w-full px-3.5 py-2 text-sm bg-white border border-slate-250 rounded-lg text-slate-850 placeholder-slate-400 focus:outline-none focus:border-blue-605 focus:ring-1 focus:ring-blue-605"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase font-mono font-bold text-slate-450 mb-1.5">Your email address</label>
                    <input 
                      type="email" 
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@company.com"
                      className="w-full px-3.5 py-2 text-sm bg-white border border-slate-250 rounded-lg text-slate-850 placeholder-slate-400 focus:outline-none focus:border-blue-605 focus:ring-1 focus:ring-blue-605"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-mono font-bold text-slate-450 mb-1.5">Who are you representing?</label>
                  <select 
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-white border border-slate-250 rounded-lg text-slate-705 focus:outline-none focus:border-blue-605 focus:ring-1 focus:ring-blue-605 cursor-pointer"
                  >
                    <option value="recruiter">Recruiter Looking to Hire (Fulltime / Part-time)</option>
                    <option value="manager">Engineering / QA Project Lead</option>
                    <option value="research">Academic Collaborator / Professor</option>
                    <option value="other">General Network Conn</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-mono font-bold text-slate-450 mb-1.5">Your Message</label>
                  <textarea 
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Describe SQA requirements, team targets, salary brackets, or technical research projects..."
                    className="w-full px-3.5 py-2 text-sm bg-white border border-slate-250 rounded-lg text-slate-850 placeholder-slate-400 focus:outline-none focus:border-blue-605 focus:ring-1 focus:ring-blue-605"
                  ></textarea>
                </div>

                <button 
                  type="submit" 
                  className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs uppercase tracking-wider rounded-lg flex items-center justify-center gap-1.5 shadow-sm transition-all cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" /> Log message to active dashboard
                </button>
              </form>

            </div>
          </div>

        </div>

        {/* 6. AWARDS, SUMMITS & SOCIETAL PROOF */}
        <div className="mb-14">
          <div className="flex items-center gap-2 mb-6 justify-center">
            <Award className="w-5 h-5 text-blue-600" />
            <h3 className="text-xs font-mono font-bold uppercase tracking-widest text-slate-400">CREDENTIALS, SUMMITS & KEYNOTE PARTICIPATIONS</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Award 1 */}
            <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-3xs hover:border-blue-400 transition-colors">
              <div className="text-blue-600 font-mono text-xs font-bold uppercase mb-1.5 bg-blue-50 w-fit px-2.5 py-0.5 rounded border border-blue-250/30">
                Participation (Academic)
              </div>
              <h4 className="text-sm font-bold text-slate-850 mb-1">National Science & Technology Week</h4>
              <p className="text-slate-500 text-xs leading-relaxed font-sans">
                Presented deep neural classification methodologies, demonstrating simulated high resolution MRI diagnostics using custom convolutional layers.
              </p>
            </div>

            {/* Award 2 */}
            <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-3xs hover:border-blue-400 transition-colors">
              <div className="text-blue-600 font-mono text-xs font-bold uppercase mb-1.5 bg-blue-50 w-fit px-2.5 py-0.5 rounded border border-blue-250/30">
                Data Science Summit
              </div>
              <h4 className="text-sm font-bold text-slate-850 mb-1">Daffodil ML & Analytics Forum</h4>
              <p className="text-slate-500 text-xs leading-relaxed font-sans">
                Participated as speaker reviewing feature vector extractions from smartphone sensors Butterworth bandfiltering pipelines.
              </p>
            </div>

            {/* Award 3 */}
            <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-3xs hover:border-blue-400 transition-colors">
              <div className="text-blue-600 font-mono text-xs font-bold uppercase mb-1.5 bg-blue-50 w-fit px-2.5 py-0.5 rounded border border-blue-250/30">
                Distinction Award
              </div>
              <h4 className="text-sm font-bold text-slate-850 mb-1">DIU Academic Dean's Honors List</h4>
              <p className="text-slate-500 text-xs leading-relaxed font-sans">
                Received academic distinction honors for compiling higher-tier software architectures during the B.Sc. in Software Engineering.
              </p>
            </div>

          </div>
        </div>

        {/* Local Memory Inbox checklist (Form submissions persistence) */}
        {submissions.length > 0 && (
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs animate-fade-in mb-10">
            <div className="flex justify-between items-center mb-4">
              <h4 className="text-xs font-mono font-bold text-slate-505 uppercase tracking-wider flex items-center gap-1.5">
                <FileCheck2 className="w-3.5 h-3.5 text-blue-600" /> LOCAL SANDBOX COMMUNICATIONS INBOX ({submissions.length})
              </h4>
              <span className="text-[10px] font-mono text-slate-400 italic">Persistent in browser local-storage database</span>
            </div>

            <div className="space-y-3 max-h-[250px] overflow-y-auto pr-1">
              {submissions.map((sub) => (
                <div key={sub.id} className="p-3 bg-slate-50 border border-slate-200/80 rounded-xl flex items-start justify-between gap-4 text-xs font-sans">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-bold text-slate-900">{sub.name}</span>
                      <span className="text-slate-400">({sub.email})</span>
                      <span className="px-2 py-0.5 bg-blue-50 border border-blue-150 rounded text-[9px] font-mono font-bold text-blue-600 uppercase">
                        {sub.role}
                      </span>
                    </div>
                    <p className="text-slate-600 leading-relaxed max-w-3xl font-sans mt-1">"{sub.message}"</p>
                    <div className="text-[9px] text-slate-400 mt-1.5 font-mono font-semibold">Logged timestamp: {sub.timestamp}</div>
                  </div>
                  
                  <button 
                    onClick={() => handleDeleteSubmission(sub.id)}
                    className="p-1.5 text-slate-400 hover:text-red-600 rounded-lg hover:bg-red-50 border border-transparent hover:border-red-200 transition-all cursor-pointer"
                    title="Remove logged entry"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Footer info text */}
        <div className="border-t border-slate-200/60 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-400 font-mono font-semibold">
          <div>
            &copy; 2026. Designed and structured by Mou Afroz Tona.
          </div>
          <div className="flex gap-4">
            <span>Portfolio active node</span>
            <span>•</span>
            <span>SQA Professional</span>
          </div>
        </div>

      </div>
    </section>
  );
}

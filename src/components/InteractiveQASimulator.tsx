import React, { useState } from 'react';
import { 
  Bug, 
  CheckCircle2, 
  AlertTriangle, 
  FileCheck, 
  Play, 
  RefreshCw, 
  Terminal, 
  ShieldAlert, 
  Award,
  ChevronRight,
  User,
  Activity
} from 'lucide-react';
import { BugSimulation } from '../types';

export default function InteractiveQASimulator() {
  const initialBugs: BugSimulation[] = [
    {
      id: 'BUG-01',
      component: 'Price Calculator Input',
      description: 'Field allows non-numeric characters causing a NaN calculation error.',
      severity: 'high',
      stepsToReproduce: [
        'Navigate to the Pricing widget below',
        'Enter alphabetical letters (e.g. "abc") into the Quantity field',
        'Notice the Total Price displays "NaN USD"'
      ],
      found: false,
      hint: 'Try entering alphabetical characters like "xyz" into the Quantity field in the interactive app preview.'
    },
    {
      id: 'BUG-02',
      component: 'Contact Form Password Validation',
      description: 'Password field accepts insecure 3-character values despite a 6-character warning.',
      severity: 'medium',
      stepsToReproduce: [
        'Go to the user sign-up preview',
        'Enter a short password (e.g. "123")',
        'Click the Submit button',
        'Observe successful completion instead of encountering a validation error'
      ],
      found: false,
      hint: 'In the sign-up mock form, check if small passwords are rejected or accepted without warning!'
    },
    {
      id: 'BUG-03',
      component: 'Avatar Upload API Endpoint',
      description: 'API lacks file-type validation, causing a server crash (500) when a non-image file is chosen.',
      severity: 'critical',
      stepsToReproduce: [
        'Click the Upload Avatar button in the simulator',
        'Select the executable file option (".exe") in the mocked dialog',
        'View the 500 API Crash log in the browser developer console panel'
      ],
      found: false,
      hint: 'Choose a risky script file format like .exe/script in the Upload Avatar select-box to crash the server.'
    },
    {
      id: 'BUG-04',
      component: 'Dark Mode Contrast System',
      description: 'Contrast breakdown: Toggling Dark Mode changes background color but leaves input text black on black.',
      severity: 'medium',
      stepsToReproduce: [
        'Toggle Dark Mode in the app container menu top-right corner',
        'Type text into the Promo Code entry field',
        'Inquire why the characters are entirely illegible (black-on-dark-navy text alignment)'
      ],
      found: false,
      hint: 'Toggle the small Sun/Moon icon in the simulated widget and type something into the promo code.'
    },
    {
      id: 'BUG-05',
      component: 'Promo Code Crash Trigger',
      description: 'System throws a Null-Pointer Exception when validating an empty input field as a coupon code.',
      severity: 'critical',
      stepsToReproduce: [
        'Leave the Promo Code input blank',
        'Click the Apply Coupon button',
        'Witness the red traceback screen crash because coupon string was not null-safe'
      ],
      found: false,
      hint: 'Try clicking "Apply Coupon" with an empty promo input field!'
    }
  ];

  const [bugs, setBugs] = useState<BugSimulation[]>(initialBugs);
  const [activeTab, setActiveTab] = useState<'app' | 'jira' | 'logs'>('app');
  
  // App Mock States
  const [quantity, setQuantity] = useState<string>('2');
  const [password, setPassword] = useState<string>('');
  const [userEmail, setUserEmail] = useState<string>('');
  const [promoCode, setPromoCode] = useState<string>('');
  const [isDarkMode, setIsDarkMode] = useState<boolean>(false);
  const [uploadedFileName, setUploadedFileName] = useState<string>('default-avatar.png');
  const [selectedFileMock, setSelectedFileMock] = useState<string>('valid'); // valid, dangerous
  
  // App Output Log states
  const [logs, setLogs] = useState<string[]>([
    'SYSTEM: Sandbox initialized successfully.',
    'UI: Ready for manual quality verification.'
  ]);
  const [showAppCrash, setShowAppCrash] = useState<boolean>(false);
  const [showSuccessModal, setShowSuccessModal] = useState<boolean>(false);
  const [showBugAlert, setShowBugAlert] = useState<{ id: string; title: string } | null>(null);

  const addLog = (message: string) => {
    setLogs(prev => [`[${new Date().toLocaleTimeString()}] ${message}`, ...prev.slice(0, 18)]);
  };

  const handleBugDiscovered = (bugId: string) => {
    const updatedBugs = bugs.map(b => {
      if (b.id === bugId && !b.found) {
        addLog(`🎯 DEFECT CAPTURED: Discovered ${b.id} (${b.component})! Logging to QA Dashboard.`);
        setShowBugAlert({ id: b.id, title: b.component });
        setTimeout(() => setShowBugAlert(null), 3500);
        return { ...b, found: true };
      }
      return b;
    });
    setBugs(updatedBugs);
  };

  // 1. Quant calculator testing
  const handleQuantityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setQuantity(val);
    
    // Check if alphabet found
    if (/[a-zA-Z]/.test(val)) {
      handleBugDiscovered('BUG-01');
      addLog(`ERR: Calculation engine encountered non-numeric input: "${val}". Result is NaN.`);
    } else {
      addLog(`CALC: Recalculated total pricing for quantity: ${val}`);
    }
  };

  // 2. Short password check
  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userEmail) {
      addLog(`FORM: Error - Email field is empty.`);
      return;
    }
    
    if (password.length > 0 && password.length < 6) {
      // In a non-buggy app, this would block submission...
      // But because our dev left BUG-02 active, we successfully log it
      handleBugDiscovered('BUG-02');
      addLog(`ALERT (SECURITY): Weak Password of "${password}" accepted by backend. Verification bypassed!`);
      setShowSuccessModal(true);
    } else {
      addLog(`FORM: User account registration mock initiated for email "${userEmail}".`);
      setShowSuccessModal(true);
    }
  };

  // 3. Avatar upload
  const handleAvatarMockUpload = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const option = e.target.value;
    if (option === 'dangerous') {
      setUploadedFileName('malicious_reverse_shell.sh');
      addLog(`POST /api/users/profile-photo - Payload received. File format: SH`);
      setTimeout(() => {
        handleBugDiscovered('BUG-03');
        addLog(`CRITICAL: 500 INTERNAL SERVER ERROR - Server crashed trying to process non-conforming file!`);
      }, 600);
    } else if (option === 'valid') {
      setUploadedFileName('mou_portrait_avatar.png');
      addLog(`POST /api/users/profile-photo - Upload success: 200 OK.`);
    }
  };

  // 4. Dark mode type
  const handlePromoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPromoCode(e.target.value);
    if (isDarkMode && e.target.value.length > 0) {
      handleBugDiscovered('BUG-04');
      addLog(`UI: Contrast check indicates text color is #000000 on background #121824. Bad Contrast ratios!`);
    }
  };

  // 5. Empty coupon click
  const handleApplyCoupon = () => {
    if (promoCode.trim() === '') {
      handleBugDiscovered('BUG-05');
      setShowAppCrash(true);
      addLog(`CRASH: java.lang.NullPointerException at com.devxhub.coupon.CouponVal.equals(CouponVal.java:42)`);
    } else {
      addLog(`COUPON: Promo value "${promoCode}" applied successfully.`);
    }
  };

  const handleResetSandbox = () => {
    setBugs(initialBugs);
    setQuantity('2');
    setPassword('');
    setUserEmail('');
    setPromoCode('');
    setIsDarkMode(false);
    setUploadedFileName('default-avatar.png');
    setShowAppCrash(false);
    setShowSuccessModal(false);
    setSelectedFileMock('valid');
    setLogs([
      'SYSTEM: Sandbox reset completed.',
      'UI: Ready for manual quality verification.'
    ]);
    addLog('Reset successful.');
  };

  const score = bugs.filter(b => b.found).length;
  const allFound = score === bugs.length;

  return (
    <section id="interactive-qa" className="py-20 bg-white border-y border-slate-200/80 grid-bg relative overflow-hidden">
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-600/5 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-10 w-96 h-96 bg-blue-600/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title Block */}
        <div className="mb-14 text-center max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-mono font-bold text-blue-600 bg-blue-50 border border-blue-200 rounded-full mb-4">
            <Bug className="w-3.5 h-3.5 stroke-[2.5]" /> INTERACTIVE SQA PLAYROOM
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-slate-900 mb-4">
            Are You a Good Tester? <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Find the Defects!</span>
          </h2>
          <p className="text-slate-600 font-sans text-base">
            Mou builds resilient systems. Play the role of a QA Engineer in this mock viewport. 
            Identify all <strong className="text-blue-600 font-bold">5 logical defects</strong> left in this simulated app container, track them on our live QA dashboard, and claim your Senior QA certification badge!
          </p>
        </div>

        {/* Floating Bug Discovery Alert */}
        {showBugAlert && (
          <div className="fixed bottom-6 right-6 z-50 bg-[#1e293b] border-2 border-blue-600 shadow-2xl rounded-xl p-4 max-w-sm animate-bounce flex items-start gap-3 text-white">
            <CheckCircle2 className="w-6 h-6 text-blue-400 flex-shrink-0 mt-0.5" />
            <div>
              <div className="text-xs font-mono font-bold text-blue-400 uppercase tracking-widest">Defect Discovered</div>
              <h4 className="text-sm font-bold text-white mt-0.5">{showBugAlert.id}: {showBugAlert.title}</h4>
              <p className="text-xs text-slate-300 mt-1">Successfully logged to the active QA Test Suite.</p>
            </div>
          </div>
        )}

        {/* Dashboard Frame */}
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-lg">
          
          {/* Header Panel */}
          <div className="bg-[#f8fafc] px-6 py-4 border-b border-slate-200 flex flex-wrap justify-between items-center gap-4">
            <div className="flex items-center gap-3">
              <div className="flex gap-1.5">
                <span className="w-3 h-3 rounded-full bg-red-500 block"></span>
                <span className="w-3 h-3 rounded-full bg-yellow-400 block"></span>
                <span className="w-3 h-3 rounded-full bg-green-500 block"></span>
              </div>
              <div className="h-4 w-px bg-slate-200 hidden sm:block"></div>
              <div className="text-slate-500 text-xs font-mono hidden sm:block">
                ENVIRONMENT: <span className="text-blue-600 font-bold">mou.qa-testing.engine:v1.0.0</span>
              </div>
            </div>

            {/* Scoreboard */}
            <div className="flex items-center gap-4">
              <div className="bg-blue-50 px-4 py-1.5 rounded-full border border-blue-100 flex items-center gap-2">
                <Bug className={`w-4 h-4 ${score > 0 ? 'text-blue-600 animate-pulse' : 'text-slate-400'}`} />
                <span className="text-xs font-mono font-bold text-slate-700">
                  Defects Found: <span className="text-blue-600 font-extrabold">{score}/5</span>
                </span>
              </div>
              <button 
                onClick={handleResetSandbox}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-slate-700 hover:text-slate-900 bg-white hover:bg-slate-50 border border-slate-200 rounded-lg transition-colors cursor-pointer shadow-3xs"
              >
                <RefreshCw className="w-3 h-3" /> Reset Sandbox
              </button>
            </div>
          </div>

          {/* Inner Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[550px]">
            
            {/* Playroom Left - App Under Test (7 cols) */}
            <div className="lg:col-span-7 bg-slate-50 p-6 sm:p-8 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-slate-200 relative">
              
              {/* App Shell Header */}
              <div className="mb-6 flex items-center justify-between">
                <div className="flex items-center gap-2 text-slate-600 text-xs font-bold uppercase tracking-wider">
                  <Play className="w-3.5 h-3.5 text-blue-600 fill-blue-600/10" /> Simulated Web Container
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-slate-500 text-xs font-semibold">Dark Mode test:</span>
                  <button 
                    onClick={() => {
                      setIsDarkMode(!isDarkMode);
                      addLog(`SYSTEM: Layout palette switched to ${!isDarkMode ? 'Dark Navy Theme' : 'Default Soft Theme'}.`);
                    }}
                    className={`p-1.5 rounded-lg border transition-all cursor-pointer ${
                      isDarkMode 
                        ? 'bg-slate-800 border-slate-700 text-yellow-400' 
                        : 'bg-white border-slate-200 text-slate-700 shadow-3xs'
                    }`}
                    title="Toggle Dark Mode to test contrast issues"
                  >
                    {isDarkMode ? '🌙 Dark' : '☀️ Light'}
                  </button>
                </div>
              </div>

              {/* Dynamic Simulated Window Content */}
              <div className={`flex-grow rounded-xl border p-6 flex flex-col transition-all duration-300 ${
                isDarkMode 
                  ? 'bg-[#121824] border-slate-800 text-white shadow-inner' 
                  : 'bg-white border-slate-150 text-slate-800 shadow-xs'
              }`}>
                {showAppCrash ? (
                  /* App Crash View: Test Bug 5 */
                  <div className="flex-grow flex flex-col items-center justify-center p-6 text-center animate-fade-in">
                    <ShieldAlert className="w-14 h-14 text-rose-500 mb-4 animate-bounce shrink-0" />
                    <h3 className="text-lg font-mono font-bold text-rose-600 mb-2 uppercase">Runtime Framework Alert</h3>
                    <div className="bg-rose-50 text-rose-700 border border-rose-100 font-mono text-left text-[11px] p-4 rounded-lg w-full max-w-md overflow-x-auto mb-6">
                      <p className="font-bold">FATAL: java.lang.NullPointerException</p>
                      <p className="mt-1 text-slate-550">Class: com.devxhub.coupon.CouponVal</p>
                      <p className="text-slate-550">Method: executeValidateCode(promo: null)</p>
                      <p className="text-xs text-rose-600 mt-2 font-sans font-bold">Error originates when user triggers Validate button with clean, empty Promo input value.</p>
                    </div>
                    <button 
                      onClick={() => {
                        setShowAppCrash(false);
                        setPromoCode('WELCOME20');
                        addLog('RECOVERY: Re-initialized execution loop with safe input.');
                      }} 
                      className="px-4 py-2 bg-slate-900 hover:bg-blue-600 text-white text-xs font-bold rounded-lg shadow-sm cursor-pointer transition-colors uppercase tracking-wider"
                    >
                      Inject "WELCOME20" & Bypass
                    </button>
                  </div>
                ) : (
                  /* Standard Sandbox Application Form UI */
                  <div className="space-y-6 flex-grow flex flex-col justify-between">
                    
                    {/* Top Alert banner if signed up */}
                    {showSuccessModal && (
                      <div className="bg-emerald-50 border border-emerald-200 text-emerald-700 p-3 rounded-lg text-xs font-semibold flex justify-between items-center shadow-3xs">
                        <span>Success: Account registered inside mock database!</span>
                        <button onClick={() => setShowSuccessModal(false)} className="hover:underline font-bold cursor-pointer">dismiss</button>
                      </div>
                    )}

                    <div className="space-y-6">
                      {/* Grid: Columns of test fields */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        
                        {/* Box 1: SQA Price engine (BUG-01 Testbed) */}
                        <div className={`p-4 rounded-lg border ${
                          isDarkMode ? 'bg-[#1e2533] border-slate-700/80 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
                        }`}>
                          <h4 className="text-[11px] font-bold uppercase tracking-wider font-mono text-blue-600 mb-2.5 block">Pricing Calculator</h4>
                          <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Item Cost (Fixed USD)</label>
                          <div className="text-lg font-bold mb-3 font-mono">$35.00 <span className="text-xs text-slate-400">per item</span></div>
                          
                          <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Enter Quantity (Numbers only)</label>
                          <input 
                            type="text" 
                            value={quantity}
                            onChange={handleQuantityChange}
                            placeholder="e.g. 5"
                            className={`w-full px-3 py-1.5 text-sm rounded-md border font-mono tracking-wider focus:outline-none focus:ring-1 ${
                              isDarkMode 
                                ? 'bg-slate-800 border-slate-600 text-white focus:ring-blue-500' 
                                : 'bg-white border-slate-300 text-slate-900 focus:ring-blue-600'
                            }`}
                          />
                          <div className="mt-4 pt-2 border-t border-dashed border-slate-200 flex justify-between items-center">
                            <span className="text-xs font-semibold text-slate-400">Calculated Total:</span>
                            <span className="text-sm font-bold font-mono text-blue-600">
                              {/[a-zA-Z]/.test(quantity) ? 'NaN USD' : `${(Number(quantity) || 0) * 35} USD`}
                            </span>
                          </div>
                        </div>

                        {/* Box 2: Register Form (BUG-02 Testbed) */}
                        <div className={`p-4 rounded-lg border ${
                          isDarkMode ? 'bg-[#1e2533] border-slate-700/80 text-white' : 'bg-slate-50 border-slate-200 text-slate-850'
                        }`}>
                          <h4 className="text-[11px] font-bold uppercase tracking-wider font-mono text-blue-600 mb-2.5 block">Sign-Up Panel</h4>
                          <form onSubmit={handleFormSubmit} className="space-y-3">
                            <div>
                              <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Gmail Address</label>
                              <input 
                                type="email"
                                required
                                value={userEmail}
                                onChange={(e) => setUserEmail(e.target.value)}
                                placeholder="name@gmail.com"
                                className="w-full px-3 py-1.5 text-xs rounded border border-slate-300 focus:outline-none focus:border-blue-600 bg-transparent"
                              />
                            </div>
                            <div>
                              <div className="flex justify-between items-center mb-1">
                                <label className="block text-[10px] uppercase font-bold text-slate-400">Secure Password</label>
                                <span className="text-[9px] text-rose-500 font-bold font-mono">Min. 6 chars</span>
                              </div>
                              <input 
                                type="password" 
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="••••••"
                                className="w-full px-3 py-1.5 text-xs rounded border border-slate-300 focus:outline-none focus:border-blue-600 bg-transparent"
                              />
                            </div>
                            <button 
                              type="submit" 
                              className="w-full py-1.5 px-3 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded block cursor-pointer transition-colors uppercase tracking-wider"
                            >
                              Create Account
                            </button>
                          </form>
                        </div>
                      </div>

                      {/* Line: Promo and Avatar Row */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        
                        {/* Box 3: Avatar Upload (BUG-03 Testbed) */}
                        <div className={`p-4 rounded-lg border ${
                          isDarkMode ? 'bg-[#1e2533] border-slate-700/80 text-white' : 'bg-slate-50 border-slate-200 text-slate-850'
                        }`}>
                          <h4 className="text-[11px] font-bold uppercase tracking-wider font-mono text-blue-600 mb-2.5 block">Photo Upload Mock</h4>
                          
                          <div className="flex items-center gap-3 mb-3">
                            <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center text-slate-650 border border-slate-300 shrink-0 shadow-3xs">
                              <User className="w-5 h-5 text-slate-505" />
                            </div>
                            <div>
                              <div className="text-[10px] uppercase font-bold text-slate-400">Profile Artifact :</div>
                              <div className="text-[11px] font-mono text-blue-600 font-bold truncate max-w-[150px]">{uploadedFileName}</div>
                            </div>
                          </div>

                          <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Choose Mock Payload:</label>
                          <select 
                            value={selectedFileMock}
                            onChange={(e) => {
                              setSelectedFileMock(e.target.value);
                              handleAvatarMockUpload(e);
                            }}
                            className={`w-full px-2 py-1.5 text-xs rounded border focus:outline-none ${
                              isDarkMode ? 'bg-slate-800 border-slate-600 text-white' : 'bg-white border-slate-300'
                            }`}
                          >
                            <option value="valid">Select... (Choose file)</option>
                            <option value="valid">camera_shot_1.png (Valid PNG)</option>
                            <option value="dangerous">malicious_shell.sh (Executable Script)</option>
                          </select>
                        </div>

                        {/* Box 4: Promo Input & Apply Button (BUG-04 & BUG-05 Testbed) */}
                        <div className={`p-4 rounded-lg border ${
                          isDarkMode ? 'bg-[#121824] border-slate-700/80 text-white' : 'bg-slate-50 border-slate-205 text-slate-850'
                        }`}>
                          <h4 className="text-[11px] font-bold uppercase tracking-wider font-mono text-blue-600 mb-2.5 block">Promo Codes</h4>
                          
                          <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Enter Code</label>
                          <input 
                            type="text" 
                            value={promoCode}
                            onChange={handlePromoChange}
                            placeholder="e.g. SAVE20"
                            className={`w-full px-3 py-1.5 text-sm rounded border focus:ring-1 focus:outline-none transition-colors ${
                              isDarkMode 
                                ? 'bg-transparent border-slate-700 text-[#000000] placeholder-slate-600 focus:ring-blue-500' 
                                : 'bg-white border-slate-300 text-slate-900 placeholder-slate-400 focus:ring-blue-600'
                            }`}
                          />
                          {isDarkMode && promoCode.length > 0 && (
                            <span className="text-[9px] text-amber-600 mt-1.5 block font-mono font-bold leading-normal">
                              ⚠️ Contrast alert: Is text visible? (Typeface evaluates to #000000 on dark background!)
                            </span>
                          )}

                          <button 
                            type="button"
                            onClick={handleApplyCoupon}
                            className="mt-3 w-full py-1.5 px-3 bg-slate-900 hover:bg-blue-600 text-slate-100 text-xs font-bold rounded cursor-pointer transition-colors uppercase tracking-wider"
                          >
                            Apply Coupon code
                          </button>
                        </div>
                      </div>

                    </div>

                    {/* Developer Terminal logs */}
                    <div className="mt-4 pt-4 border-t border-slate-205">
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-[10px] font-mono text-slate-400 font-bold flex items-center gap-1">
                          <Terminal className="w-3 h-3 text-blue-600" /> API LOG / SERVER ECHO:
                        </span>
                        <span className="text-[10px] font-mono text-blue-600 font-bold">ACTIVE SHELL</span>
                      </div>
                      <div className="h-20 bg-slate-900 rounded-lg p-2.5 font-mono text-[9px] text-slate-300 overflow-y-auto space-y-1 scrollbar-thin">
                        {logs.map((log, i) => (
                          <div key={i} className={
                            log.includes('CRITICAL') || log.includes('ERR') 
                              ? 'text-red-400' 
                              : log.includes('🎯') 
                                ? 'text-blue-400 font-bold' 
                                : log.includes('ALERT') 
                                  ? 'text-amber-400' 
                                  : 'text-slate-300'
                          }>
                            {log}
                          </div>
                        ))}
                      </div>
                    </div>

                  </div>
                )}
              </div>

            </div>

            {/* Playroom Right - Active Jira QA Board (5 cols) */}
            <div className="lg:col-span-5 bg-slate-50 p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <span className="h-2.5 w-2.5 rounded-full bg-blue-600 animate-pulse"></span>
                  <h3 className="text-xs font-mono font-bold uppercase tracking-widest text-[#64748b]">Active Jira Bugtracker</h3>
                </div>

                <div className="text-xs sm:text-sm font-sans text-slate-600 mb-6 font-medium">
                  Review the simulated workspace inputs on the left. Interact with components to diagnose 5 bugs, which register below automatically.
                </div>

                {/* Bug Accordion Checklist */}
                <div className="space-y-3 max-h-[360px] overflow-y-auto pr-1">
                  {bugs.map((bug) => (
                    <div 
                      key={bug.id}
                      className={`p-3.5 rounded-xl border transition-all duration-300 ${
                        bug.found 
                          ? 'bg-blue-50/50 border-blue-300 text-slate-800' 
                          : 'bg-white border-slate-200 text-slate-400 opacity-80'
                      }`}
                    >
                      <div className="flex justify-between items-start gap-2 mb-1">
                        <div className="flex items-center gap-2">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold font-mono ${
                            bug.found ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-400'
                          }`}>
                            {bug.id}
                          </span>
                          <span className={`text-[10px] font-mono font-bold ${
                            bug.severity === 'critical' ? 'text-red-600' : bug.severity === 'high' ? 'text-orange-600' : 'text-amber-600'
                          }`}>
                            [{bug.severity.toUpperCase()}]
                          </span>
                        </div>
                        
                        {bug.found ? (
                          <span className="text-[10px] font-bold font-mono text-blue-600 flex items-center gap-1">
                            <CheckCircle2 className="w-3.5 h-3.5 text-blue-600" /> RECORDED
                          </span>
                        ) : (
                          <span className="text-[10px] font-mono text-slate-400 flex items-center gap-1 font-semibold">
                            <AlertTriangle className="w-3.5 h-3.5 text-slate-350 shrink-0" /> PENDING CODE
                          </span>
                        )}
                      </div>

                      <h4 className="text-xs font-bold text-slate-800 mt-2">{bug.component}</h4>
                      <p className="text-[11px] text-slate-500 mt-1 leading-normal font-sans">{bug.description}</p>
                      
                      {!bug.found && (
                        <div className="mt-2.5 pt-2 border-t border-slate-100 flex flex-col gap-1 text-[11px] bg-slate-50 p-2.5 rounded">
                          <span className="font-bold text-blue-600 text-[9px] uppercase font-mono tracking-wider">Playroom Hint:</span>
                          <span className="text-slate-500 font-sans">{bug.hint}</span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Status footer inside card */}
              <div className="mt-6 pt-4 border-t border-slate-200 flex flex-col gap-3">
                <div className="flex justify-between items-center text-xs font-mono font-bold">
                  <span className="text-slate-500">DEFECT CAPTURE METRIC:</span>
                  <span className="text-blue-600 font-extrabold">{allFound ? '100%' : `${score * 20}%`}</span>
                </div>
                
                {/* Horizontal progress representation */}
                <div className="h-1.5 w-full bg-slate-200 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-blue-600 transition-all duration-500" 
                    style={{ width: `${score * 20}%` }}
                  ></div>
                </div>

                {allFound ? (
                  /* Awesome Cert view if user found all */
                  <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-center mt-2 animate-fade-in shadow-2xs">
                    <Award className="w-10 h-10 text-blue-600 mx-auto mb-2 animate-bounce" />
                    <h4 className="text-xs font-bold text-slate-800 font-mono tracking-wide uppercase">Sandbox Certification Complete!</h4>
                    <p className="text-[11px] text-slate-650 mt-1 font-sans leading-normal">
                      You mapped all 5 critical framework anomalies. Mou's portfolio validates your systematic QA approach & sharp attention to bounds.
                    </p>
                    <div className="inline-block mt-3 px-3 py-1 bg-slate-900 text-white text-[9px] font-bold font-mono rounded-full uppercase tracking-wider">
                      ★ Signed Mou Afroz Tona
                    </div>
                  </div>
                ) : (
                  <div className="text-[10px] font-mono text-center text-slate-500 font-medium">
                    💡 Hint: Discover all 5 anomalies inside the active panel to complete the checklist!
                  </div>
                )}
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

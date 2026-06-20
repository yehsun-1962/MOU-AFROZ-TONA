import React, { useState, useEffect } from 'react';
import { 
  Brain, 
  Settings, 
  Cpu, 
  TrendingUp, 
  Search, 
  Activity, 
  CheckCircle,
  Database,
  Smartphone,
  ChevronRight,
  Info
} from 'lucide-react';
import { AcademicProject } from '../types';

export default function ResearchVisualizer() {
  const [selectedThesis, setSelectedThesis] = useState<'msc' | 'bsc'>('msc');
  
  // Model Parameters
  const [epochs, setEpochs] = useState<number>(30);
  const [lr, setLr] = useState<number>(0.001);
  const [isTraining, setIsTraining] = useState<boolean>(false);
  const [trainingProgress, setTrainingProgress] = useState<number>(0);
  const [activeEpoch, setActiveEpoch] = useState<number>(0);
  const [currentLoss, setCurrentLoss] = useState<number>(0.69);
  const [currentAcc, setCurrentAcc] = useState<number>(55.2);
  const [testLog, setTestLog] = useState<string[]>([]);
  
  // Selection instances for M.Sc (MRI Classify)
  const [mscSampleIndex, setMscSampleIndex] = useState<number>(0);
  const mscSamples = [
    { name: 'MRI Scan Sample-A14 (Glioma)', label: 'Glioma Tumor Identified', groundTruth: 'Glioma', ratio: 98.4 },
    { name: 'MRI Scan Sample-B09 (Meningioma)', label: 'Meningioma Tumor Identified', groundTruth: 'Meningioma', ratio: 99.1 },
    { name: 'MRI Scan Sample-C33 (Healthy)', label: 'No Tumor Detected (Healthy)', groundTruth: 'Healthy', ratio: 99.8 },
    { name: 'MRI Scan Sample-D04 (Pituitary)', label: 'Pituitary Tumor Identified', groundTruth: 'Pituitary', ratio: 97.6 }
  ];

  // Selection instances for B.Sc (Human Activity Recognition)
  const [bscSampleIndex, setBscSampleIndex] = useState<number>(0);
  const bscSamples = [
    { name: 'Accelerometer Trace - Walk', action: 'Walking', truth: 'Walking', metric: 95.2, frequency: '3.4Hz' },
    { name: 'Accelerometer Trace - Static', action: 'Sitting', truth: 'Sitting', metric: 98.1, frequency: '0.1Hz' },
    { name: 'Accelerometer Trace - Elevate', action: 'Going Upstairs', truth: 'Going Upstairs', metric: 93.6, frequency: '2.8Hz' },
    { name: 'Accelerometer Trace - Run', action: 'Running / High Intensity', truth: 'Running', metric: 96.9, frequency: '6.2Hz' }
  ];

  // Thesis static info
  const templates: Record<'msc' | 'bsc', AcademicProject> = {
    msc: {
      title: 'MRI-Based Brain Tumor Classification Using Enhanced Deep CNNs',
      type: 'M.Sc. Thesis',
      institution: 'Jahangirnagar University',
      grade: '3.52 / 4.00 (M.Sc. in IT)',
      summary: 'Developed an end-to-end Computer Vision pipeline implementing custom deep convolutional architectures (CNNs) to automate pituitary, glioma, and meningioma tumor categorization on clinical MRIs, resolving major spatial variance issues.',
      methodology: [
        'Advanced image contrast scaling & raw MRI normalization',
        'Custom multi-tier CNN architecture & feature abstraction layers',
        'Dropout layers for over-fitting minimization, tested with Adam optimizer',
        'Validation on 3,264 clinical brain MRI structures'
      ],
      metrics: [
        { label: 'Dataset Size', value: '3,264 Scans' },
        { label: 'CNN Accuracy', value: '98.53%' },
        { label: 'F1 Score', value: '0.982' },
        { label: 'Processing Speed', value: '42ms / scan' }
      ],
      icon: 'brain'
    },
    bsc: {
      title: 'Smartphone Sensor-Based Robust Human Activity Recognition',
      type: 'B.Sc. Thesis',
      institution: 'Daffodil International University',
      grade: '3.59 / 4.00 (B.Sc. in Software Eng., Major: Data Science)',
      summary: 'Engineered a highly accurate machine learning system utilizing raw accelerometer and gyroscope time-series data from consumer smartphones to classify dynamic and static physical postures with low CPU footprint.',
      methodology: [
        'Noise filter processing (Median & 3rd-order Butterworth band-pass filter)',
        'Sliding window segmentation (2.56sec durations with 50% overlap)',
        'Handcrafting 561-feature vectors (mean, standard deviation, entropy)',
        'Deployment-ready light ML classifications (Support Vector & Random Forest)'
      ],
      metrics: [
        { label: 'Sensor Channels', value: '3-Axis Accel & Gyro' },
        { label: 'Classification Accuracy', value: '96.2%' },
        { label: 'Postures Tracked', value: '6 Postures' },
        { label: 'Model Weight', value: '4.2 MB' }
      ],
      icon: 'smartphone'
    }
  };

  const activeData = templates[selectedThesis];

  const handleRunTraining = () => {
    setIsTraining(true);
    setTrainingProgress(0);
    setActiveEpoch(0);
    setCurrentLoss(0.72);
    setCurrentAcc(48.5);
    setTestLog(['SYSTEM: Initiating Deep Learning simulation...', 'STAGE 1: Preparing image spatial vectors...']);
  };

  useEffect(() => {
    let interval: any = null;
    if (isTraining && activeEpoch < epochs) {
      interval = setInterval(() => {
        const nextEpoch = activeEpoch + 1;
        setActiveEpoch(nextEpoch);
        
        // Simulating the gradual decay of loss and increase of accuracy based on Mou's actual research parameters
        const ratio = nextEpoch / epochs;
        const lossDecay = 0.72 - (0.72 - 0.045) * Math.pow(ratio, 0.8) - (Math.random() * 0.02);
        const accBoost = 48.5 + (98.5 - 48.5) * Math.pow(ratio, 0.5) + (Math.random() * 1.5);
        
        setCurrentLoss(Math.max(0.021, Number(lossDecay.toFixed(4))));
        setCurrentAcc(Math.min(99.6, Number(accBoost.toFixed(1))));
        setTrainingProgress(Math.floor(ratio * 100));

        if (nextEpoch % Math.ceil(epochs / 4) === 0 || nextEpoch === epochs) {
          setTestLog(prev => [
            `Epoch ${nextEpoch}/${epochs} - Loss: ${lossDecay.toFixed(4)} - Training Acc: ${accBoost.toFixed(2)}%`,
            ...prev
          ]);
        }

        if (nextEpoch === epochs) {
          setIsTraining(false);
          setTestLog(prev => [
            `🎯 SUCCESS: Network validation finalized. Optimal weight file saved.`,
            `Test Accuracy: ${selectedThesis === 'msc' ? '98.53%' : '96.20%'}`,
            ...prev
          ]);
        }
      }, 80);
    }
    return () => clearInterval(interval);
  }, [isTraining, activeEpoch, epochs, selectedThesis]);

  return (
    <section id="research" className="py-20 bg-white border-t border-slate-200 relative overflow-hidden">
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-indigo-600/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 animate-fade-in">
        
        {/* Section Heading */}
        <div className="mb-14 text-center max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-mono font-bold text-indigo-600 bg-indigo-50 border border-indigo-200/50 rounded-full mb-4 font-mono">
            <Brain className="w-3.5 h-3.5" /> ACADEMIC INNOVATION & INSIGHTS
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-slate-900 mb-4">
            Data Science & <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Deep Learning Theses</span>
          </h2>
          <p className="text-slate-600 font-sans text-base">
            Exploring how raw sensory inputs and bio-medical images can be transformed into actionable insights through advanced deep learning and signal processing algorithms.
          </p>
        </div>

        {/* Dynamic Selector Tabs */}
        <div className="flex justify-center mb-10 gap-2">
          <button
            onClick={() => {
              setSelectedThesis('msc');
              handleRunTraining();
            }}
            className={`px-5 py-3 rounded-xl border font-display text-sm font-bold transition-all shadow-sm flex items-center gap-2 cursor-pointer ${
              selectedThesis === 'msc'
                ? 'bg-indigo-600 text-white border-indigo-600'
                : 'bg-white border-slate-200 text-slate-600 hover:text-slate-800'
            }`}
          >
            <Brain className="w-4.5 h-4.5 shrink-0" /> M.Sc. Thesis (Brain MRIs CNN)
          </button>
          
          <button
            onClick={() => {
              setSelectedThesis('bsc');
              handleRunTraining();
            }}
            className={`px-5 py-3 rounded-xl border font-display text-sm font-bold transition-all shadow-sm flex items-center gap-2 cursor-pointer ${
              selectedThesis === 'bsc'
                ? 'bg-indigo-600 text-white border-indigo-600'
                : 'bg-white border-slate-200 text-slate-600 hover:text-slate-800'
            }`}
          >
            <Smartphone className="w-4.5 h-4.5 shrink-0" /> B.Sc. Thesis (Smartphone Sensors)
          </button>
        </div>

        {/* Content Container (Grid Layout) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column - Academic & Methodology Details (5 cols) */}
          <div className="lg:col-span-5 bg-slate-50 border border-slate-200/80 rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow-xs">
            <div>
              <div className="flex items-center gap-2 text-indigo-600 font-mono text-xs uppercase tracking-wider mb-2 font-bold">
                <span>{activeData.institution}</span>
                <span>•</span>
                <span>JU / DIU</span>
              </div>
              
              <h3 className="text-xl sm:text-2xl font-bold font-sans text-slate-900 leading-tight mb-4">
                {activeData.title}
              </h3>

              <div className="bg-indigo-50 border border-indigo-100 p-2.5 rounded-lg mb-6 flex items-center gap-2 text-xs text-indigo-700 font-semibold shadow-3xs">
                <Info className="w-4.5 h-4.5 text-indigo-600 flex-shrink-0" />
                <span>Academic Grade: <strong>{activeData.grade}</strong></span>
              </div>

              <h4 className="text-xs font-bold text-slate-850 font-mono uppercase tracking-wider mb-2">Thesis Abstract</h4>
              <p className="text-sm text-slate-600 leading-relaxed mb-6 font-sans">
                {activeData.summary}
              </p>

              <h4 className="text-xs font-bold text-slate-850 font-mono uppercase tracking-wider mb-3">Key Methodology</h4>
              <ul className="space-y-2.5">
                {activeData.methodology.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-600">
                    <ChevronRight className="w-4 h-4 text-indigo-600 flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Performance KPIs Grid */}
            <div className="grid grid-cols-2 gap-4 mt-8 pt-6 border-t border-slate-200">
              {activeData.metrics.map((metric, idx) => (
                <div key={idx} className="bg-white p-3.5 rounded-xl border border-slate-200 text-center shadow-3xs">
                  <div className="text-[10px] uppercase font-mono font-extrabold text-slate-400 mb-0.5">{metric.label}</div>
                  <div className="text-lg font-bold font-sans text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                    {metric.value}
                  </div>
                </div>
              ))}
            </div>

          </div>

          {/* Right Column - Interactive Deep Learning Sandbox Simulator (7 cols) */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col shadow-md select-none">
            
            {/* Header controls */}
            <div className="bg-slate-50 px-5 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs text-slate-600 font-mono font-bold uppercase tracking-wider flex items-center gap-1.5">
                <Cpu className="w-3.5 h-3.5 text-indigo-600" /> Interactive Model sandbox
              </span>
              <div className="flex items-center gap-2">
                <Settings className="w-3.5 h-3.5 text-slate-400" />
                <span className="text-[11px] text-slate-500 font-mono font-bold">Parameters</span>
              </div>
            </div>

            {/* Settings & Parameters Body */}
            <div className="p-6 border-b border-slate-200 bg-slate-50/50 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                
                {/* Hyperparameter 1 */}
                <div>
                  <div className="flex justify-between items-center text-xs font-mono font-bold text-slate-555 mb-2">
                    <span>EPOCHS (ITERATIONS)</span>
                    <span className="text-indigo-600 font-extrabold">{epochs}</span>
                  </div>
                  <input 
                    type="range" 
                    min="10" 
                    max="60" 
                    value={epochs}
                    disabled={isTraining}
                    onChange={(e) => setEpochs(Number(e.target.value))}
                    className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                  />
                  <span className="text-[10px] text-slate-400 block mt-1 font-mono font-semibold">Tuning loops decreases loss threshold</span>
                </div>

                {/* Hyperparameter 2 */}
                <div>
                  <div className="flex justify-between items-center text-xs font-mono font-bold text-slate-555 mb-2">
                    <span>LEARNING RATE</span>
                    <span className="text-indigo-650 font-extrabold">{lr}</span>
                  </div>
                  <select 
                    value={lr}
                    disabled={isTraining}
                    onChange={(e) => setLr(Number(e.target.value))}
                    className="w-full px-2 py-1.5 text-xs bg-white border border-slate-250 text-slate-705 rounded font-mono focus:outline-none focus:border-indigo-600 cursor-pointer"
                  >
                    <option value="0.01">0.01 (Fast convergence)</option>
                    <option value="0.001">0.001 (Recommended default)</option>
                    <option value="0.0001">0.0001 (High precision, slow)</option>
                  </select>
                  <span className="text-[10px] text-slate-400 block mt-1 font-mono font-semibold">Corrective gradient scale</span>
                </div>

              </div>

              {/* Training progress view or trigger */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-slate-200">
                <button
                  onClick={handleRunTraining}
                  disabled={isTraining}
                  className={`px-4 py-2.5 rounded-lg text-xs font-bold text-white flex items-center justify-center gap-1.5 transition-all w-full sm:w-auto cursor-pointer uppercase tracking-wider ${
                    isTraining 
                      ? 'bg-slate-400 text-slate-100 cursor-not-allowed' 
                      : 'bg-indigo-650 hover:bg-indigo-700 shadow-3xs'
                  }`}
                >
                  {isTraining ? 'Training CNN Network...' : 'Compile convolutional training'}
                </button>

                {isTraining && (
                  <div className="flex-grow max-w-xs flex items-center gap-3">
                    <div className="h-2 flex-grow bg-slate-200 rounded-full overflow-hidden">
                      <div className="h-full bg-indigo-600" style={{ width: `${trainingProgress}%` }}></div>
                    </div>
                    <span className="text-xs font-mono font-bold text-slate-600">{trainingProgress}%</span>
                  </div>
                )}
              </div>
            </div>

            {/* Neural Net Layer Output visualization */}
            <div className="p-6 flex-grow flex flex-col justify-between space-y-6">
              
              {/* Conditional outputs */}
              {selectedThesis === 'msc' ? (
                /* M.Sc brain MRI scans classifier workspace */
                <div>
                  <div className="flex justify-between items-center mb-3">
                    <div className="text-xs font-mono font-bold text-slate-400">SELECT SCAN BUFFER TARGET:</div>
                    <span className="text-[11px] text-indigo-600 font-bold font-mono">Dataset validation fold</span>
                  </div>

                  {/* Scans selection grid */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-4">
                    {mscSamples.map((samp, idx) => (
                      <button
                        key={idx}
                        onClick={() => {
                          if (!isTraining) {
                            setMscSampleIndex(idx);
                            setTestLog(prev => [`[SELECTED] Loaded MRI sample path B_TUMOR_${idx}.png into model input buffer.`, ...prev]);
                          }
                        }}
                        disabled={isTraining}
                        className={`p-2.5 rounded-lg border text-left font-mono transition-all ${
                          mscSampleIndex === idx 
                            ? 'bg-indigo-50 border-indigo-400 text-indigo-950 font-bold' 
                            : 'bg-slate-50 border-slate-200 text-slate-500 hover:text-slate-800 hover:bg-slate-100 cursor-pointer'
                        }`}
                      >
                        <div className="text-[10px] leading-tight truncate">{samp.name}</div>
                        <div className="text-[9px] text-[#818cf8] mt-1 font-bold truncate">Path: {samp.groundTruth}</div>
                      </button>
                    ))}
                  </div>

                  {/* Classifier processing visualization layout */}
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-4 bg-slate-50 p-4 rounded-xl border border-slate-200">
                    
                    {/* MRI mock graphic (4 cols) */}
                    <div className="md:col-span-4 flex flex-col items-center justify-center p-2 border-r border-slate-200/85">
                      <div className="w-24 h-24 rounded-lg bg-white border border-slate-250 flex items-center justify-center relative overflow-hidden shadow-inner">
                        
                        {/* Dynamic brain drawing overlay */}
                        <div className="absolute inset-0 opacity-40 bg-radial from-indigo-500/20 via-transparent to-transparent"></div>
                        <Brain className={`w-12 h-12 text-slate-400 ${isTraining ? 'animate-pulse text-indigo-500' : ''}`} />
                        
                        {/* Scanline overlay */}
                        <div className="absolute left-0 right-0 h-0.5 bg-indigo-550 opacity-40 shadow-xs animate-[bounce_3s_infinite]"></div>

                        {/* Prediction label mock */}
                        <div className="absolute bottom-1 right-1 text-[8px] font-mono bg-white text-slate-400 px-1 border border-slate-200">
                          Res: 256
                        </div>
                      </div>
                      <div className="text-[10px] text-slate-500 font-mono mt-1.5 uppercase font-bold truncate max-w-full">
                        {mscSamples[mscSampleIndex].name}
                      </div>
                    </div>

                    {/* CNN features extraction layer info (8 cols) */}
                    <div className="md:col-span-8 flex flex-col justify-between">
                      <div className="space-y-2">
                        <div className="text-[10px] text-slate-400 font-mono font-bold tracking-wider">CONVOLUTIONAL ACTIVATION WAVEFRONT:</div>
                        
                        <div className="space-y-1.5">
                          <div className="flex justify-between text-[11px] font-mono font-semibold">
                            <span className="text-slate-500">Layer-01 (Feature Vectors)</span>
                            <span className="text-indigo-600 font-bold">{isTraining ? 'Extracting...' : '128 Channels (Done)'}</span>
                          </div>
                          <div className="h-1 bg-slate-200 rounded-full overflow-hidden">
                            <div className="h-full bg-indigo-600 transition-all duration-300" style={{ width: isTraining ? '60%' : '100%' }}></div>
                          </div>

                          <div className="flex justify-between text-[11px] font-mono font-semibold">
                            <span className="text-slate-500">Layer-02 (Softmax Multi-Class)</span>
                            <span className="text-indigo-650 font-bold">{isTraining ? 'Classifying...' : 'Weights Validated'}</span>
                          </div>
                          <div className="h-1 bg-slate-200 rounded-full overflow-hidden">
                            <div className="h-full bg-indigo-650 transition-all duration-300" style={{ width: isTraining ? '20%' : '100%' }}></div>
                          </div>
                        </div>
                      </div>

                      {/* Display Outputs */}
                      <div className="mt-3 pt-3 border-t border-slate-200 flex items-center justify-between">
                        <div>
                          <div className="text-[9px] text-slate-400 font-mono font-bold联合 uppercase">Inference Output:</div>
                          <div className="text-xs font-bold text-slate-800">{mscSamples[mscSampleIndex].label}</div>
                        </div>
                        <div className="text-right">
                          <div className="text-[10px] text-slate-450 font-mono font-bold">CONFIDENCE RATE:</div>
                          <div className="text-xs font-bold text-emerald-600 font-mono">
                            {isTraining ? 'Processing...' : `${mscSamples[mscSampleIndex].ratio}%`}
                          </div>
                        </div>
                      </div>

                    </div>

                  </div>
                </div>
              ) : (
                /* B.Sc smartphone signals classifier workspace */
                <div>
                  <div className="flex justify-between items-center mb-3">
                    <div className="text-xs font-mono font-bold text-slate-400">SELECT SMARTPHONE DATA PROFILE:</div>
                    <span className="text-[11px] text-blue-600 font-bold font-mono">Sensory validation folds</span>
                  </div>

                  {/* Samples selector */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-4">
                    {bscSamples.map((samp, idx) => (
                      <button
                        key={idx}
                        onClick={() => {
                          if (!isTraining) {
                            setBscSampleIndex(idx);
                            setTestLog(prev => [`[SELECTED] Loaded sensory dataframe SENSOR_TRACE_${idx}.csv into ML engine.`, ...prev]);
                          }
                        }}
                        disabled={isTraining}
                        className={`p-2.5 rounded-lg border text-left font-mono transition-all ${
                          bscSampleIndex === idx 
                            ? 'bg-blue-50 border-blue-450 text-blue-955 font-bold' 
                            : 'bg-slate-50 border-slate-200 text-slate-500 hover:text-slate-800 hover:bg-slate-100 cursor-pointer'
                        }`}
                      >
                        <div className="text-[10px] leading-tight truncate">{samp.name}</div>
                        <div className="text-[9px] text-blue-600 mt-1 font-bold">POSTURE: {samp.truth}</div>
                      </button>
                    ))}
                  </div>

                  {/* Sensors waveform classification steps structure */}
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-4 bg-slate-50 p-4 rounded-xl border border-slate-205">
                    
                    {/* Accelerometer Waveform display (4 cols) */}
                    <div className="md:col-span-5 flex flex-col justify-between p-2 border-r border-slate-200">
                      <div className="text-[10px] text-slate-400 font-mono font-bold mb-2">RAW SIGNAL TRACE (3-AXIS ACCEL):</div>
                      
                      {/* Fake animated waveform graph */}
                      <div className="h-16 w-full bg-white rounded border border-slate-200/80 flex items-center justify-around overflow-hidden p-1 relative shadow-3xs">
                        <div className="absolute inset-x-0 top-1/2 h-px bg-slate-100"></div>
                        
                        {/* Interactive dynamic bars resembling wave lines */}
                        <div className="flex items-end gap-[2px] h-full w-full">
                          {Array.from({ length: 24 }).map((_, i) => {
                            const val = Math.sin(i / 1.5) * 40 * (bscSampleIndex === 3 ? 1.5 : bscSampleIndex === 1 ? 0.1 : 0.8) + 40;
                            return (
                              <div 
                                key={i} 
                                className={`w-1 rounded-t-sm transition-all duration-300 ${
                                  bscSampleIndex === 3 
                                    ? 'bg-red-500' 
                                    : bscSampleIndex === 1 
                                      ? 'bg-slate-400' 
                                      : 'bg-blue-600'
                                  }`} 
                                style={{ height: `${val}%` }}
                              ></div>
                            );
                          })}
                        </div>
                      </div>

                      <div className="flex justify-between items-center text-[10px] font-mono text-slate-400 mt-2 font-bold">
                        <span>Freq: {bscSamples[bscSampleIndex].frequency}</span>
                        <span>Slice: 2.56s</span>
                      </div>
                    </div>

                    {/* Classifier pipeline (7 cols) */}
                    <div className="md:col-span-7 flex flex-col justify-between">
                      <div className="space-y-1">
                        <div className="text-[10px] text-slate-400 font-mono font-bold tracking-wider">HAR PIPELINE ALIGNMENT:</div>
                        <div className="text-xs text-slate-800 font-bold flex items-center gap-1 font-sans">
                          <TrendingUp className="w-4 h-4 text-blue-650" /> Support Vector Machine (SVM)
                        </div>
                        <p className="text-[11px] text-slate-500 mt-1 leading-normal font-sans">
                          Segments raw dynamic waves, runs Butterworth signal filters, and classifies the coordinates gesture into 6 static postures.
                        </p>
                      </div>

                      {/* Display Outputs */}
                      <div className="mt-3 pt-3 border-t border-slate-200 /80 flex items-center justify-between">
                        <div>
                          <div className="text-[9px] text-slate-400 font-mono font-bold uppercase	">CLASSIFIED GESTURE:</div>
                          <div className="text-xs font-bold text-slate-800">{bscSamples[bscSampleIndex].action}</div>
                        </div>
                        <div className="text-right">
                          <div className="text-[10px] text-slate-450 font-mono font-bold">ACCURACY RATIO:</div>
                          <div className="text-xs font-extrabold text-blue-600 font-mono">
                            {bscSamples[bscSampleIndex].metric}% Confidence
                          </div>
                        </div>
                      </div>

                    </div>

                  </div>
                </div>
              )}

              {/* Classifier Console Monitor logs */}
              <div>
                <span className="text-[10px] text-slate-450 font-mono font-bold block mb-1">REAL-TIME VALIDATION MONITOR:</span>
                <div className="h-20 bg-slate-900 border border-slate-850 rounded-lg p-2.5 font-mono text-[9px] text-slate-300 overflow-y-auto space-y-1 scrollbar-thin">
                  
                  {isTraining && (
                    <div className="text-indigo-450 animate-pulse font-bold">
                      [DL ENGINE] Optimizing hyperparameters... Loss reduces to: {currentLoss}...
                    </div>
                  )}

                  {testLog.length > 0 ? (
                    testLog.map((log, i) => (
                      <div key={i} className={log.includes('SUCCESS') ? 'text-emerald-400 font-bold' : 'text-slate-300'}>
                        {log}
                      </div>
                    ))
                  ) : (
                    <div className="text-slate-500 font-semibold">Validation terminal ready. Press "Initialize CNN Model Training" to pipeline epoch telemetry.</div>
                  )}

                </div>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

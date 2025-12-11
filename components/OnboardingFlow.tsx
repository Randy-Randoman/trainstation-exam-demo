import React, { useState, useRef, useEffect } from 'react';
import { generateOnboardingTask } from '../services/geminiService';
import { OnboardingTask } from '../types';
import { VerifiedCard } from './VerifiedCard';
import { Video, Mic, CheckCircle, ArrowRight, Loader2, PlayCircle, XCircle } from 'lucide-react';

const DOMAINS = [
  "Distributed Systems",
  "Biotech & Genomics",
  "Fintech Security",
  "LLM Infrastructure",
  "Supply Chain Logistics"
];

export const OnboardingFlow: React.FC = () => {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectedDomain, setSelectedDomain] = useState('');
  const [loading, setLoading] = useState(false);
  const [task, setTask] = useState<OnboardingTask | null>(null);
  
  // Camera mock
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [recordingComplete, setRecordingComplete] = useState(false);
  const [stream, setStream] = useState<MediaStream | null>(null);

  const handleDomainSelect = async (domain: string) => {
    setSelectedDomain(domain);
    setLoading(true);
    try {
      const generatedTask = await generateOnboardingTask(domain);
      setTask(generatedTask);
      setStep(2);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const startCamera = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
      setStream(mediaStream);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
    } catch (err) {
      console.error("Camera access denied or unavailable", err);
    }
  };

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
    }
  };

  const toggleRecording = () => {
    if (!isRecording) {
      setIsRecording(true);
      if (!stream) startCamera();
    } else {
      setIsRecording(false);
      setRecordingComplete(true);
      stopCamera();
    }
  };

  useEffect(() => {
      // Clean up on unmount
      return () => stopCamera();
  }, []);

  return (
    <div className="max-w-3xl mx-auto p-6 animate-in fade-in duration-500">
      
      {/* Progress */}
      <div className="flex items-center justify-between mb-8 px-2">
        <div className="flex items-center space-x-2">
          <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${step >= 1 ? 'bg-blue-600 text-white' : 'bg-slate-200 text-slate-500'}`}>1</div>
          <span className="text-sm font-medium text-slate-700">Domain</span>
        </div>
        <div className="h-0.5 flex-1 mx-4 bg-slate-200">
             <div className={`h-full bg-blue-600 transition-all duration-500`} style={{ width: step >= 2 ? '100%' : '0%' }}></div>
        </div>
        <div className="flex items-center space-x-2">
          <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${step >= 2 ? 'bg-blue-600 text-white' : 'bg-slate-200 text-slate-500'}`}>2</div>
          <span className="text-sm font-medium text-slate-700">The Challenge</span>
        </div>
        <div className="h-0.5 flex-1 mx-4 bg-slate-200">
             <div className={`h-full bg-blue-600 transition-all duration-500`} style={{ width: step >= 3 ? '100%' : '0%' }}></div>
        </div>
        <div className="flex items-center space-x-2">
           <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${step >= 3 ? 'bg-blue-600 text-white' : 'bg-slate-200 text-slate-500'}`}>3</div>
           <span className="text-sm font-medium text-slate-700">Portfolio</span>
        </div>
      </div>

      {/* Step 1: Select Domain */}
      {step === 1 && (
        <div className="space-y-6">
          <div className="text-center space-y-2 mb-10">
            <h1 className="text-3xl font-bold text-slate-900">Select your arena.</h1>
            <p className="text-slate-500">To build your verified portfolio, we need to see you in action. Choose your primary specialty.</p>
          </div>
          
          <div className="grid gap-4">
            {DOMAINS.map((domain) => (
              <button
                key={domain}
                onClick={() => handleDomainSelect(domain)}
                className="group relative flex items-center justify-between p-4 bg-white border border-slate-200 rounded-xl hover:border-blue-500 hover:shadow-md transition-all text-left"
              >
                <span className="font-semibold text-slate-800 group-hover:text-blue-600">{domain}</span>
                {loading && selectedDomain === domain ? (
                    <Loader2 size={20} className="text-blue-500 animate-spin" />
                ) : (
                    <ArrowRight size={20} className="text-slate-300 group-hover:text-blue-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                )}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Step 2: The Task */}
      {step === 2 && task && (
        <div className="space-y-8">
            <div className="bg-slate-900 text-white p-6 rounded-xl shadow-lg">
                <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-bold uppercase tracking-widest text-blue-400">Assessment Scenario</span>
                    <span className="text-xs bg-slate-800 px-2 py-1 rounded text-slate-300">{task.domain}</span>
                </div>
                <h2 className="text-xl font-bold mb-4">{task.scenario}</h2>
                <div className="bg-slate-800/50 p-4 rounded-lg border border-slate-700">
                    <p className="text-sm text-slate-300 font-mono"><span className="text-blue-400">$</span> {task.instructions}</p>
                </div>
            </div>

            <div className="border-2 border-dashed border-slate-200 rounded-xl p-8 flex flex-col items-center justify-center space-y-4 bg-slate-50 relative overflow-hidden">
                {!recordingComplete ? (
                    <>
                        <div className={`relative w-full max-w-md aspect-video bg-black rounded-lg overflow-hidden shadow-xl mb-4 ${isRecording ? 'ring-2 ring-red-500' : ''}`}>
                             {isRecording ? (
                                <video ref={videoRef} autoPlay muted playsInline className="w-full h-full object-cover" />
                             ) : (
                                <div className="w-full h-full flex items-center justify-center bg-slate-800 text-slate-500">
                                    <Video size={48} />
                                </div>
                             )}
                             {isRecording && (
                                <div className="absolute top-2 right-2 flex items-center space-x-1">
                                    <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                                    <span className="text-xs text-white font-mono">REC</span>
                                </div>
                             )}
                        </div>

                        {!isRecording ? (
                             <button onClick={toggleRecording} className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-full shadow-lg transition-transform hover:scale-105 flex items-center">
                                <Video size={20} className="mr-2" /> Start Recording
                            </button>
                        ) : (
                            <button onClick={toggleRecording} className="px-8 py-3 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-full shadow-lg transition-transform hover:scale-105 flex items-center">
                                <XCircle size={20} className="mr-2" /> Stop & Submit
                            </button>
                        )}
                        <p className="text-xs text-slate-400 mt-2">Max duration: 2 mins • Audio & Video Required</p>
                    </>
                ) : (
                    <div className="text-center py-8 space-y-4 animate-in zoom-in-90">
                        <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                            <CheckCircle size={32} />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-slate-900">Recording Captured</h3>
                            <p className="text-slate-500">Your response is being processed for verification.</p>
                        </div>
                        <button onClick={() => setStep(3)} className="px-6 py-2.5 bg-slate-900 text-white rounded-lg font-medium hover:bg-slate-800 transition-colors">
                            Complete Onboarding
                        </button>
                    </div>
                )}
            </div>
        </div>
      )}

      {/* Step 3: Success */}
      {step === 3 && (
        <div className="text-center space-y-8 animate-in slide-in-from-bottom-8 duration-700">
            <div>
                 <h2 className="text-3xl font-bold text-slate-900 mb-2">Welcome to the Network.</h2>
                 <p className="text-slate-500">Your Portfolio Card has been generated and is now viewable by verified Labs.</p>
            </div>
            
            <div className="flex justify-center">
                <VerifiedCard 
                    expert={{
                        id: "new-user",
                        name: "You",
                        title: `${selectedDomain} Specialist`,
                        specialty: selectedDomain,
                        verified: true,
                        rating: 5.0,
                        hourlyRate: 300,
                        tags: ["New Member", "Vetted"],
                        imageUrl: "https://picsum.photos/200/200?random=10"
                    }} 
                    className="w-full max-w-md transform scale-110 shadow-2xl"
                />
            </div>
            
            <div className="pt-8 text-sm text-slate-400">
                Redirecting to dashboard...
            </div>
        </div>
      )}
    </div>
  );
};

import React, { useState } from 'react';
import { analyzeLabRequest } from '../services/geminiService';
import { MatchReport } from '../types';
import { VerifiedCard } from './VerifiedCard';
import { Send, Loader2, CheckCircle2, FileText, Sparkles } from 'lucide-react';

export const LabConsole: React.FC = () => {
  const [request, setRequest] = useState('');
  const [loading, setLoading] = useState(false);
  const [matchReport, setMatchReport] = useState<MatchReport | null>(null);

  const handleSubmit = async () => {
    if (!request.trim()) return;
    setLoading(true);
    setMatchReport(null);
    try {
      const report = await analyzeLabRequest(request);
      setMatchReport(report);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      {/* Header */}
      <div className="space-y-2">
        <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Lab Console</h2>
        <p className="text-slate-500 text-lg">Describe your critical need. Our Concierge AI will match you with a vetted expert.</p>
      </div>

      {/* Input Area */}
      <div className="glass-panel rounded-2xl p-1 border border-slate-200 shadow-sm focus-within:ring-2 focus-within:ring-blue-500/20 transition-all">
        <textarea
          value={request}
          onChange={(e) => setRequest(e.target.value)}
          placeholder="e.g. We need a senior pytorch engineer to review our custom transformer architecture for potential optimization bottlenecks before we scale training..."
          className="w-full h-40 p-6 bg-transparent border-none resize-none focus:ring-0 text-slate-800 placeholder:text-slate-400 text-lg leading-relaxed"
        />
        <div className="bg-slate-50 px-4 py-3 rounded-xl flex justify-between items-center border-t border-slate-100">
          <div className="flex items-center space-x-2 text-xs text-slate-500">
            <Sparkles size={14} className="text-purple-500" />
            <span>AI-Powered Matching</span>
          </div>
          <button
            onClick={handleSubmit}
            disabled={loading || !request.trim()}
            className="inline-flex items-center justify-center px-6 py-2.5 bg-slate-900 text-white font-medium rounded-lg hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {loading ? (
              <>
                <Loader2 size={18} className="mr-2 animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                Find Expert <Send size={16} className="ml-2" />
              </>
            )}
          </button>
        </div>
      </div>

      {/* Results Area */}
      {matchReport && (
        <div className="space-y-6 animate-in zoom-in-95 duration-500">
            <div className="flex items-center space-x-2 text-emerald-600 font-medium">
                <CheckCircle2 size={20} />
                <span>Match Identified</span>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8">
                {/* Left: Report Details */}
                <div className="space-y-6">
                    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                        <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">Concierge Summary</h3>
                        <p className="text-slate-700 leading-relaxed mb-4">
                            {matchReport.summary}
                        </p>
                        <div className="flex items-center space-x-4">
                            <div className="flex-1 bg-slate-100 rounded-full h-2">
                                <div className="bg-emerald-500 h-2 rounded-full" style={{ width: `${matchReport.fitScore}%` }}></div>
                            </div>
                            <span className="text-sm font-bold text-emerald-600">{matchReport.fitScore}% Match</span>
                        </div>
                    </div>

                    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                         <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">Reasoning</h3>
                         <div className="prose prose-sm prose-slate">
                            <p>{matchReport.reasoning}</p>
                         </div>
                    </div>
                    
                    <button className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl shadow-md shadow-blue-200 transition-all flex items-center justify-center">
                        Request Engagement <span className="ml-2 opacity-80 text-sm font-normal">(4hr SLA)</span>
                    </button>
                </div>

                {/* Right: Expert Card */}
                <div>
                     <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">Recommended Expert</h3>
                    <VerifiedCard expert={matchReport.expert} className="transform hover:scale-[1.02] duration-300" />
                    
                    <div className="mt-6 flex items-start space-x-3 p-4 bg-amber-50 rounded-lg border border-amber-100 text-amber-800 text-sm">
                        <FileText size={18} className="shrink-0 mt-0.5" />
                        <p>This expert has a pre-verified portfolio containing <strong>3 similar case studies</strong>. Access will be granted upon booking.</p>
                    </div>
                </div>
            </div>
        </div>
      )}
    </div>
  );
};

import React from 'react';
import { ExpertProfile } from '../types';
import { CheckCircle, ShieldCheck, Star } from 'lucide-react';

interface VerifiedCardProps {
  expert: ExpertProfile;
  className?: string;
}

export const VerifiedCard: React.FC<VerifiedCardProps> = ({ expert, className = '' }) => {
  return (
    <div className={`relative overflow-hidden bg-white border border-slate-200 rounded-xl shadow-lg transition-all duration-300 hover:shadow-xl ${className}`}>
      {/* Abstract Background Decoration */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-bl-full -mr-10 -mt-10 opacity-50 pointer-events-none"></div>
      
      <div className="p-6 relative z-10">
        <div className="flex items-start justify-between">
          <div className="flex items-center space-x-4">
            <div className="relative">
              <img 
                src={expert.imageUrl} 
                alt={expert.name} 
                className="w-16 h-16 rounded-full object-cover border-2 border-slate-100 shadow-sm"
              />
              {expert.verified && (
                <div className="absolute -bottom-1 -right-1 bg-blue-600 text-white p-1 rounded-full border-2 border-white" title="Verified Expert">
                  <ShieldCheck size={12} fill="currentColor" />
                </div>
              )}
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900 leading-tight">{expert.name}</h3>
              <p className="text-sm text-slate-500 font-medium">{expert.title}</p>
              <div className="flex items-center mt-1 space-x-2">
                <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-slate-100 text-slate-800">
                  {expert.specialty}
                </span>
                <span className="flex items-center text-xs font-semibold text-amber-500">
                  <Star size={12} fill="currentColor" className="mr-1" />
                  {expert.rating}
                </span>
              </div>
            </div>
          </div>
          
          <div className="text-right">
             <div className="text-sm font-semibold text-slate-400 uppercase tracking-wider">Rate</div>
             <div className="text-xl font-bold text-slate-900">${expert.hourlyRate}/hr</div>
          </div>
        </div>

        <div className="mt-6 border-t border-slate-100 pt-4">
          <div className="flex flex-wrap gap-2">
            {expert.tags.map((tag, i) => (
              <span key={i} className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-blue-700 border border-blue-100">
                {tag}
              </span>
            ))}
          </div>
        </div>
        
        <div className="mt-4 flex items-center justify-between text-xs text-slate-400">
          <div className="flex items-center space-x-1">
             <CheckCircle size={14} className="text-emerald-500" />
             <span>Identity Verified</span>
          </div>
           <div className="flex items-center space-x-1">
             <CheckCircle size={14} className="text-emerald-500" />
             <span>Skills Assessed</span>
          </div>
        </div>
      </div>
      
      {/* Bottom accent bar */}
      <div className="h-1.5 w-full bg-gradient-to-r from-blue-600 via-indigo-500 to-purple-500"></div>
    </div>
  );
};

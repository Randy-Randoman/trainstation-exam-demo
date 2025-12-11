import React from 'react';
import { VerifiedCard } from './VerifiedCard';
import { ExpertProfile } from '../types';
import { Bell, Briefcase, Calendar, ChevronRight, CreditCard, Settings } from 'lucide-react';

const CURRENT_USER: ExpertProfile = {
  id: "me",
  name: "Alex Sterling",
  title: "Principal Infrastructure Architect",
  specialty: "High-Scale Distributed Systems",
  verified: true,
  rating: 5.0,
  hourlyRate: 450,
  tags: ["Kubernetes", "Rust", "Cost Optimization"],
  imageUrl: "https://picsum.photos/200/200?random=4"
};

const ENGAGEMENTS = [
    { id: 1, client: "Nebula Labs", task: "Database Sharding Strategy", status: "Active", rate: "$450/hr", nextAction: "Review due tomorrow" },
    { id: 2, client: "Quantum Financial", task: "Security Audit", status: "Pending Payment", rate: "$450/hr", nextAction: "Invoice sent" },
];

export const ExpertPortal: React.FC = () => {
  return (
    <div className="max-w-6xl mx-auto p-6 grid grid-cols-1 lg:grid-cols-12 gap-8 animate-in fade-in duration-700">
      
      {/* Sidebar / Left Column */}
      <div className="lg:col-span-4 space-y-6">
        <div>
            <h2 className="text-2xl font-bold text-slate-900">Welcome, Alex.</h2>
            <p className="text-slate-500 text-sm mt-1">Member since Feb 2024</p>
        </div>
        
        <VerifiedCard expert={CURRENT_USER} />

        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
            <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">Your Wallet</h3>
            <div className="flex items-baseline space-x-1">
                <span className="text-3xl font-bold text-slate-900">$2,450.00</span>
                <span className="text-emerald-500 text-sm font-medium">+12%</span>
            </div>
            <p className="text-slate-500 text-sm mb-4">Available for payout</p>
            <button className="w-full py-2 bg-slate-50 hover:bg-slate-100 text-slate-700 font-medium rounded-lg text-sm border border-slate-200 transition-colors">
                Manage Payouts
            </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="lg:col-span-8 space-y-8">
        
        {/* Stats Row */}
        <div className="grid grid-cols-3 gap-4">
            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                <div className="flex items-center space-x-2 text-slate-400 mb-2">
                    <Briefcase size={16} />
                    <span className="text-xs font-semibold uppercase">Active Jobs</span>
                </div>
                <div className="text-2xl font-bold text-slate-900">1</div>
            </div>
             <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                <div className="flex items-center space-x-2 text-slate-400 mb-2">
                    <Bell size={16} />
                    <span className="text-xs font-semibold uppercase">Invites</span>
                </div>
                <div className="text-2xl font-bold text-slate-900">3</div>
            </div>
             <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                <div className="flex items-center space-x-2 text-slate-400 mb-2">
                    <Calendar size={16} />
                    <span className="text-xs font-semibold uppercase">Hours Logged</span>
                </div>
                <div className="text-2xl font-bold text-slate-900">12.5</div>
            </div>
        </div>

        {/* Engagements List */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                <h3 className="font-bold text-slate-900 text-lg">Current Engagements</h3>
                <button className="text-sm text-blue-600 font-medium hover:text-blue-700">View All</button>
            </div>
            <div className="divide-y divide-slate-100">
                {ENGAGEMENTS.map((job) => (
                    <div key={job.id} className="p-6 hover:bg-slate-50 transition-colors flex items-center justify-between group cursor-pointer">
                        <div className="flex items-start space-x-4">
                            <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 font-bold text-sm">
                                {job.client.substring(0, 2).toUpperCase()}
                            </div>
                            <div>
                                <h4 className="font-semibold text-slate-900">{job.task}</h4>
                                <p className="text-sm text-slate-500">{job.client} • {job.rate}</p>
                            </div>
                        </div>
                        <div className="flex items-center space-x-6">
                            <div className="text-right">
                                <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${job.status === 'Active' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                                    {job.status}
                                </span>
                                <p className="text-xs text-slate-400 mt-1">{job.nextAction}</p>
                            </div>
                            <ChevronRight size={18} className="text-slate-300 group-hover:text-slate-500 transition-colors" />
                        </div>
                    </div>
                ))}
            </div>
        </div>

        {/* Invite Teaser */}
        <div className="bg-gradient-to-r from-slate-900 to-slate-800 rounded-xl p-6 text-white shadow-lg relative overflow-hidden">
             <div className="relative z-10">
                 <h3 className="font-bold text-lg mb-2">Council Invitation</h3>
                 <p className="text-slate-300 text-sm mb-4 max-w-md">You've been nominated for the Q3 Technical Advisory Council for a Series B Biotech.</p>
                 <button className="px-4 py-2 bg-white text-slate-900 rounded-lg text-sm font-semibold hover:bg-slate-100 transition-colors">
                     Review Invitation
                 </button>
             </div>
             <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full blur-3xl -mr-16 -mt-16"></div>
        </div>

      </div>
    </div>
  );
};

"use client";
import React from 'react';
import { GitGraph, Settings2, Info, ArrowRight, Play, CheckCircle2, Clock, UserCheck, MessageSquare, Activity, ShieldCheck } from 'lucide-react';

const WorkflowNode = ({ title, description, icon: Icon, type }: { title: string, description: string, icon: any, type: 'initial' | 'intermediate' | 'final' }) => {
  const bgColors = {
    initial: 'bg-indigo-50 border-indigo-200 text-indigo-700',
    intermediate: 'bg-blue-50 border-blue-200 text-blue-700',
    final: 'bg-emerald-50 border-emerald-200 text-emerald-700'
  };

  const iconBgs = {
    initial: 'bg-indigo-100',
    intermediate: 'bg-blue-100',
    final: 'bg-emerald-100'
  };

  return (
    <div className={`p-4 rounded-2xl border-2 ${bgColors[type]} shadow-sm hover:shadow-md transition-all duration-200 w-64 group relative`}>
      <div className="flex items-start gap-3">
        <div className={`w-10 h-10 rounded-xl ${iconBgs[type]} flex items-center justify-center shrink-0`}>
          <Icon className="w-5 h-5" />
        </div>
        <div>
          <h3 className="font-extrabold text-sm tracking-tight">{title}</h3>
          <p className="text-[10px] opacity-80 font-medium leading-tight mt-0.5">{description}</p>
        </div>
      </div>
      
      {/* Connector lines indicators */}
      <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-1 h-1 bg-current rounded-full opacity-20"></div>
    </div>
  );
};

const ActionLabel = ({ text }: { text: string }) => (
  <div className="bg-white px-3 py-1 rounded-full border border-gray-100 shadow-sm text-[9px] font-black uppercase tracking-wider text-text-muted flex items-center gap-1.5 whitespace-nowrap z-10">
    <Play className="w-2 h-2 fill-current" />
    {text}
  </div>
);

export default function WorkflowsPage() {
  return (
    <div className="flex flex-col gap-8 animate-slide-up">
      <style>{`
        @keyframes dash {
          to { stroke-dashoffset: -12; }
        }
        .animate-dash {
          animation: dash 1s linear infinite;
        }
      `}</style>
      
      {/* Header Section */}
      <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm flex items-center justify-between">
        <div className="flex items-center gap-5">
          <div className="w-14 h-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center shadow-inner">
            <GitGraph className="w-7 h-7" />
          </div>
          <div>
            <h1 className="text-2xl font-black text-text-main tracking-tight">Project Workflow</h1>
            <p className="text-text-muted text-xs font-semibold mt-0.5">Automated ticket lifecycle for Student Support</p>
          </div>
        </div>
        <button className="flex items-center gap-2 bg-primary hover:bg-primary-hover text-white px-6 py-3 rounded-xl font-bold text-xs transition-all shadow-lg shadow-primary/20 active:scale-95">
          <Settings2 className="w-4 h-4" />
          Customize Workflow
        </button>
      </div>

      {/* Visual Canvas */}
      <div className="bg-[#11111E] rounded-3xl border border-gray-800 p-12 min-h-[700px] relative overflow-hidden flex flex-col items-center">
        {/* Legend */}
        <div className="absolute top-8 left-8 flex items-center gap-6 bg-[#161624] p-3 rounded-xl border border-gray-800 z-20">
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-indigo-500"></div>
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Initial</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-blue-500"></div>
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Intermediate</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-500"></div>
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Final</span>
          </div>
        </div>

        {/* Info Box */}
        <div className="absolute top-8 right-8 flex items-center gap-2 text-gray-500 text-[10px] font-bold uppercase tracking-widest">
          <Info className="w-4 h-4" />
          Auto-layout: Enabled
        </div>

        {/* Workflow Diagram */}
        <div className="flex flex-col items-center relative mt-12 w-full max-w-4xl">
          
          <svg className="w-0 h-0 absolute pointer-events-none">
            <defs>
              <filter id="glow">
                <feGaussianBlur stdDeviation="3" result="blur"/>
                <feMerge>
                  <feMergeNode in="blur"/>
                  <feMergeNode in="SourceGraphic"/>
                </feMerge>
              </filter>
            </defs>
          </svg>

          {/* Node: Backlog / Open */}
          <div className="relative z-10">
            <WorkflowNode 
              title="Ticket Backlog" 
              description="New queries waiting for initial triage" 
              icon={Clock} 
              type="initial" 
            />
          </div>

          {/* Vertical Path 1 */}
          <div className="flex flex-col items-center justify-center relative h-16 w-full">
            <svg width="2" height="64" className="overflow-visible">
              <path id="path1" d="M 1 0 L 1 64" fill="none" stroke="#374151" strokeWidth="2" strokeDasharray="6 6" className="animate-dash" />
              <circle r="4" fill="#6366f1" filter="url(#glow)">
                <animateMotion dur="1.5s" repeatCount="indefinite">
                  <mpath href="#path1"/>
                </animateMotion>
              </circle>
            </svg>
            <div className="absolute top-1/2 -translate-y-1/2">
              <ActionLabel text="Assign to Agent" />
            </div>
          </div>

          {/* Node: Assigned */}
          <div className="relative z-10">
            <WorkflowNode 
              title="Ready / Assigned" 
              description="Agent assigned and reviewing documents" 
              icon={UserCheck} 
              type="intermediate" 
            />
          </div>

          {/* Vertical Path 2 */}
          <div className="flex flex-col items-center justify-center relative h-16 w-full">
            <svg width="2" height="64" className="overflow-visible">
              <path id="path2" d="M 1 0 L 1 64" fill="none" stroke="#374151" strokeWidth="2" strokeDasharray="6 6" className="animate-dash" />
              <circle r="4" fill="#3b82f6" filter="url(#glow)">
                <animateMotion dur="1.5s" repeatCount="indefinite">
                  <mpath href="#path2"/>
                </animateMotion>
              </circle>
            </svg>
            <div className="absolute top-1/2 -translate-y-1/2">
              <ActionLabel text="Start Processing" />
            </div>
          </div>

          {/* Node: In Progress */}
          <div className="relative z-10">
            <WorkflowNode 
              title="In Progress" 
              description="Active coordination with universities/banks" 
              icon={Activity} 
              type="intermediate" 
            />
          </div>

          {/* Split Path Start Connector */}
          <div className="h-12 w-full flex justify-center">
            <svg width="2" height="48" className="overflow-visible">
              <path id="path3" d="M 1 0 L 1 48" fill="none" stroke="#374151" strokeWidth="2" strokeDasharray="6 6" className="animate-dash" />
              <circle r="4" fill="#3b82f6" filter="url(#glow)">
                <animateMotion dur="1s" repeatCount="indefinite">
                  <mpath href="#path3"/>
                </animateMotion>
              </circle>
            </svg>
          </div>

          {/* Complex Split Path */}
          <div className="w-full flex justify-center gap-32 relative">
            {/* Left Branch: Pending Student */}
            <div className="flex flex-col items-center gap-12 pt-16 relative">
              <svg className="absolute -top-12 left-1/2 -translate-x-1/2 w-32 h-12 overflow-visible">
                <path id="path4" d="M 128 1 L 16 1 A 15 15 0 0 0 1 16 L 1 48" fill="none" stroke="#374151" strokeWidth="2" strokeDasharray="6 6" className="animate-dash" />
                <circle r="4" fill="#3b82f6" filter="url(#glow)">
                  <animateMotion dur="2s" repeatCount="indefinite">
                    <mpath href="#path4"/>
                  </animateMotion>
                </circle>
              </svg>
              <div className="absolute -top-4 left-0">
                <ActionLabel text="Info Required" />
              </div>
              <WorkflowNode 
                title="Pending Student" 
                description="Waiting for student to upload documents" 
                icon={MessageSquare} 
                type="intermediate" 
              />
            </div>

            {/* Right Branch: Final Review */}
            <div className="flex flex-col items-center gap-12 pt-16 relative">
              <svg className="absolute -top-12 right-1/2 translate-x-1/2 w-32 h-12 overflow-visible">
                <path id="path5" d="M 0 1 L 112 1 A 15 15 0 0 1 127 16 L 127 48" fill="none" stroke="#374151" strokeWidth="2" strokeDasharray="6 6" className="animate-dash" />
                <circle r="4" fill="#3b82f6" filter="url(#glow)">
                  <animateMotion dur="2s" repeatCount="indefinite">
                    <mpath href="#path5"/>
                  </animateMotion>
                </circle>
              </svg>
              <div className="absolute -top-4 right-0">
                <ActionLabel text="Verify Success" />
              </div>
              <WorkflowNode 
                title="Final Review" 
                description="Final audit before closing the case" 
                icon={ShieldCheck} 
                type="intermediate" 
              />
            </div>
          </div>

          {/* Final Convergence */}
          <div className="relative pt-16 w-full flex justify-center">
             {/* Converging lines */}
             <svg className="absolute top-0 left-1/2 -translate-x-1/2 w-[320px] h-[24px] overflow-visible">
               <path id="path6" d="M 0 15 L 155 15 A 5 5 0 0 1 160 20 L 160 24" fill="none" stroke="#374151" strokeWidth="2" strokeDasharray="6 6" className="animate-dash" />
               <circle r="4" fill="#10b981" filter="url(#glow)">
                 <animateMotion dur="2s" repeatCount="indefinite">
                   <mpath href="#path6"/>
                 </animateMotion>
               </circle>

               <path id="path7" d="M 320 15 L 165 15 A 5 5 0 0 0 160 20 L 160 24" fill="none" stroke="#374151" strokeWidth="2" strokeDasharray="6 6" className="animate-dash" />
               <circle r="4" fill="#10b981" filter="url(#glow)">
                 <animateMotion dur="2s" repeatCount="indefinite">
                   <mpath href="#path7"/>
                 </animateMotion>
               </circle>
             </svg>
             
             <div className="absolute top-8 left-1/2 -translate-x-1/2">
               <ActionLabel text="Complete Task" />
             </div>

             <div className="mt-8 relative z-10">
              <WorkflowNode 
                title="Resolved" 
                description="Query completed and student notified" 
                icon={CheckCircle2} 
                type="final" 
              />
             </div>
          </div>

        </div>

        {/* Decorative background grid */}
        <div className="absolute inset-0 pointer-events-none opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>
      </div>

      {/* Stats Footer */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
          <span className="text-[10px] font-bold text-text-muted uppercase tracking-wider block mb-1">Average Velocity</span>
          <span className="text-xl font-black text-text-main">3.2 Days</span>
          <p className="text-[10px] text-success-teal font-bold mt-1">↑ 12% faster than last month</p>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
          <span className="text-[10px] font-bold text-text-muted uppercase tracking-wider block mb-1">Bottleneck Point</span>
          <span className="text-xl font-black text-urgent-red">Pending Student</span>
          <p className="text-[10px] text-text-muted font-bold mt-1">Avg. wait time: 48 hours</p>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
          <span className="text-[10px] font-bold text-text-muted uppercase tracking-wider block mb-1">Workflow Health</span>
          <span className="text-xl font-black text-primary">Excellent</span>
          <p className="text-[10px] text-success-teal font-bold mt-1">98% automation coverage</p>
        </div>
      </div>
    </div>
  );
}

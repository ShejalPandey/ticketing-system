"use client";
import React from 'react';
import Link from 'next/link';
import { Activity, CheckCircle2, AlertCircle, Clock, Server, ShieldCheck, Zap } from 'lucide-react';
import Footer from '@/components/Footer';

const LeapLogo = ({ className = "w-8 h-8" }) => (
  <svg className={className} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="40" height="40" rx="10" fill="#4F46E5" />
    <path d="M12 15L20 11L28 15V25L20 29L12 25V15Z" fill="white" opacity="0.2" />
    <path d="M20 13V27M20 13C17 11 13 13 13 15V26C13 24 17 22 20 23M20 13C23 11 27 13 27 15V26C27 24 23 22 20 23" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const SERVICES = [
  { name: 'Customer Support Portal', status: 'operational', uptime: '99.98%' },
  { name: 'Agent Workspace', status: 'operational', uptime: '99.95%' },
  { name: 'Knowledge Base API', status: 'operational', uptime: '100%' },
  { name: 'Mobile App Sync', status: 'operational', uptime: '99.90%' },
  { name: 'Notification Service', status: 'degraded', uptime: '98.50%' },
  { name: 'Database Clusters', status: 'operational', uptime: '99.99%' },
];

export default function StatusPage() {
  return (
    <div className="min-h-screen bg-bg-lavender flex flex-col">
      {/* Landing Nav */}
      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <LeapLogo className="w-10 h-10" />
            <span className="text-xl font-extrabold tracking-tight">
              <span className="text-primary">LEAP</span>
              <span className="text-accent-orange">SCHOLAR</span>
              <span className="text-xs ml-2 font-semibold text-text-muted uppercase tracking-wider">Support</span>
            </span>
          </Link>
          <div className="hidden lg:flex items-center gap-7 text-[13px] font-bold text-text-muted">
            <Link href="/" className="hover:text-primary cursor-pointer transition-colors">Home</Link>
            <Link href="/status" className="text-primary transition-colors">System Status</Link>
          </div>
          <Link href="/login" className="bg-primary hover:bg-primary-hover text-white text-sm font-bold py-2.5 px-6 rounded-full transition-all shadow-md shadow-primary/20">
            Sign in
          </Link>
        </div>
      </nav>

      <main className="flex-1 max-w-4xl mx-auto w-full px-6 py-16">
        <div className="bg-white rounded-3xl border border-gray-100 shadow-xl overflow-hidden mb-8">
          <div className="bg-[#45A089] p-8 text-white flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <div>
                <h1 className="text-2xl font-black tracking-tight">All Systems Operational</h1>
                <p className="text-white/80 text-xs font-bold uppercase tracking-widest mt-0.5">Updated 2 minutes ago</p>
              </div>
            </div>
            <Activity className="w-10 h-10 opacity-20" />
          </div>
          
          <div className="p-8">
            <div className="grid grid-cols-1 gap-4">
              {SERVICES.map((svc) => (
                <div key={svc.name} className="flex items-center justify-between p-4 rounded-2xl border border-gray-50 hover:bg-gray-50 transition-colors">
                  <div className="flex items-center gap-3">
                    {svc.status === 'operational' ? (
                      <div className="w-2 h-2 rounded-full bg-[#45A089]"></div>
                    ) : (
                      <div className="w-2 h-2 rounded-full bg-accent-orange animate-pulse"></div>
                    )}
                    <span className="font-extrabold text-text-main text-sm">{svc.name}</span>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="text-right">
                      <span className="text-[10px] text-text-muted font-bold block uppercase tracking-wider">Uptime</span>
                      <span className="text-xs font-black text-text-main">{svc.uptime}</span>
                    </div>
                    <span className={`text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full ${
                      svc.status === 'operational' ? 'bg-[#45A089]/10 text-[#45A089]' : 'bg-accent-orange/10 text-accent-orange'
                    }`}>
                      {svc.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Uptime History Chart Placeholder */}
        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-8 mb-8">
          <h2 className="font-black text-text-main text-lg mb-6 flex items-center gap-2">
            <Zap className="w-5 h-5 text-primary" />
            System Performance (24h)
          </h2>
          <div className="h-32 w-full flex items-end gap-1 px-2">
            {[...Array(60)].map((_, i) => (
              <div 
                key={i} 
                className="flex-1 bg-primary/20 rounded-t-sm hover:bg-primary transition-colors cursor-help"
                style={{ height: `${Math.floor(Math.random() * 40) + 60}%` }}
                title="Response Time: 124ms"
              ></div>
            ))}
          </div>
          <div className="flex justify-between mt-4 text-[10px] font-bold text-text-muted uppercase tracking-widest">
            <span>24 hours ago</span>
            <span>Now</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-primary flex items-center justify-center shrink-0">
              <Server className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-extrabold text-text-main text-sm">Main Infrastructure</h3>
              <p className="text-text-muted text-[11px] mt-1">AWS US-East-1 (Primary)</p>
            </div>
          </div>
          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-500 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-extrabold text-text-main text-sm">Security & Compliance</h3>
              <p className="text-text-muted text-[11px] mt-1">SSL/TLS 1.3 Encryption Active</p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import { ChevronDown, MessageSquare, HelpCircle, FileText, Settings, ShieldCheck } from 'lucide-react';
import Footer from '@/components/Footer';

const LeapLogo = ({ className = "w-8 h-8" }) => (
  <svg className={className} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="40" height="40" rx="10" fill="#4F46E5" />
    <path d="M12 15L20 11L28 15V25L20 29L12 25V15Z" fill="white" opacity="0.2" />
    <path d="M20 13V27M20 13C17 11 13 13 13 15V26C13 24 17 22 20 23M20 13C23 11 27 13 27 15V26C27 24 23 22 20 23" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const FAQ_DATA = [
  {
    category: 'General Support',
    icon: <HelpCircle className="w-5 h-5" />,
    questions: [
      {
        q: "How do I raise a support ticket?",
        a: "You can raise a ticket by clicking the 'Raise a Ticket / Query' button on the homepage or dashboard. Fill in the details of your query, and our agents will respond within 15 minutes."
      },
      {
        q: "How can I track the status of my query?",
        a: "Navigate to 'My Tickets' in the navbar or your dashboard. Each ticket will show its current status: Open, In Progress, Resolved, or Closed."
      }
    ]
  },
  {
    category: 'Admissions & Visas',
    icon: <FileText className="w-5 h-5" />,
    questions: [
      {
        q: "What documents are required for a student visa?",
        a: "Standard requirements include a valid passport, university acceptance letter (I-20 for US, CAS for UK), proof of funds, and academic transcripts. Check our Knowledge Base for country-specific checklists."
      },
      {
        q: "Can I change my university shortlist after submission?",
        a: "Yes, you can raise a 'Change Request' ticket under the Admissions category, and your counselor will help you update your preferences."
      }
    ]
  },
  {
    category: 'Technical Issues',
    icon: <Settings className="w-5 h-5" />,
    questions: [
      {
        q: "I can't log into my dashboard. What should I do?",
        a: "Ensure you are using your registered email. If you forgot your password, use the 'Reset Password' link on the login page. If the issue persists, contact our technical support."
      },
      {
        q: "Is my data secure on Leap Scholar?",
        a: "Absolutely. We use industry-standard encryption and strict data privacy protocols to ensure your documents and personal information are safe."
      }
    ]
  }
];

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<string | null>(null);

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
            <Link href="/faqs" className="text-primary transition-colors">FAQs</Link>
          </div>
          <Link href="/login" className="bg-primary hover:bg-primary-hover text-white text-sm font-bold py-2.5 px-6 rounded-full transition-all shadow-md shadow-primary/20">
            Sign in
          </Link>
        </div>
      </nav>

      <main className="flex-1 max-w-4xl mx-auto w-full px-6 py-16">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-extrabold text-text-main tracking-tight mb-4">
            Frequently Asked <span className="brand-heading-italic">Questions</span>
          </h1>
          <p className="text-text-muted text-base">
            Everything you need to know about Leap Scholar support and your study abroad journey.
          </p>
        </div>

        <div className="space-y-12">
          {FAQ_DATA.map((cat, catIdx) => (
            <div key={catIdx} className="space-y-4">
              <div className="flex items-center gap-3 text-primary">
                {cat.icon}
                <h2 className="text-lg font-black uppercase tracking-wider">{cat.category}</h2>
              </div>
              
              <div className="space-y-3">
                {cat.questions.map((item, qIdx) => {
                  const id = `${catIdx}-${qIdx}`;
                  const isOpen = openIndex === id;
                  return (
                    <div key={qIdx} className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm transition-all duration-200">
                      <button 
                        onClick={() => setOpenIndex(isOpen ? null : id)}
                        className="w-full px-6 py-5 text-left flex items-center justify-between hover:bg-gray-50/50 transition-colors"
                      >
                        <span className="font-extrabold text-text-main text-sm pr-8">{item.q}</span>
                        <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
                      </button>
                      
                      <div className={`transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'} overflow-hidden`}>
                        <div className="px-6 pb-6 text-sm text-text-muted leading-relaxed border-t border-gray-50 pt-4">
                          {item.a}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Contact CTA */}
        <div className="mt-20 bg-primary/5 border border-primary/10 rounded-3xl p-8 lg:p-12 text-center flex flex-col items-center gap-6">
          <div className="w-16 h-16 rounded-2xl bg-primary/10 text-primary flex items-center justify-center">
            <MessageSquare className="w-8 h-8" />
          </div>
          <div>
            <h3 className="text-2xl font-black text-text-main tracking-tight">Still have questions?</h3>
            <p className="text-text-muted mt-2 text-sm max-w-md mx-auto">
              If you couldn't find the answer you're looking for, please raise a support ticket and our team will be happy to assist.
            </p>
          </div>
          <Link href="/login" className="bg-primary hover:bg-primary-hover text-white font-bold py-3 px-8 rounded-full transition-all shadow-lg shadow-primary/20">
            Contact Support
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}

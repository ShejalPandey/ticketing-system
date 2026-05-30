"use client";
import React from 'react';
import Link from 'next/link';
import { Mail, Phone, MessageSquare, MapPin, Globe, Clock } from 'lucide-react';
import Footer from '@/components/Footer';

const LeapLogo = ({ className = "w-8 h-8" }) => (
  <svg className={className} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="40" height="40" rx="10" fill="#4F46E5" />
    <path d="M12 15L20 11L28 15V25L20 29L12 25V15Z" fill="white" opacity="0.2" />
    <path d="M20 13V27M20 13C17 11 13 13 13 15V26C13 24 17 22 20 23M20 13C23 11 27 13 27 15V26C27 24 23 22 20 23" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function ContactPage() {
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
            <Link href="/faqs" className="hover:text-primary transition-colors">FAQs</Link>
            <Link href="/contact" className="text-primary transition-colors">Contact Support</Link>
          </div>
          <Link href="/login" className="bg-primary hover:bg-primary-hover text-white text-sm font-bold py-2.5 px-6 rounded-full transition-all shadow-md shadow-primary/20">
            Sign in
          </Link>
        </div>
      </nav>

      <main className="flex-1 max-w-7xl mx-auto w-full px-6 py-16">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-extrabold text-text-main tracking-tight mb-4">
            Get in <span className="brand-heading-italic">Touch</span>
          </h1>
          <p className="text-text-muted text-base max-w-2xl mx-auto">
            Have a question or need assistance with your study abroad application? Our support team is here to help you every step of the way.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Methods */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm flex flex-col items-center text-center">
              <div className="w-14 h-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-4">
                <Mail className="w-7 h-7" />
              </div>
              <h3 className="font-extrabold text-text-main mb-2">Email Us</h3>
              <p className="text-text-muted text-sm mb-4">For general queries and documentation support.</p>
              <a href="mailto:contact@leapscholar.com" className="text-primary font-bold hover:underline">contact@leapscholar.com</a>
            </div>

            <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm flex flex-col items-center text-center">
              <div className="w-14 h-14 rounded-2xl bg-[#45A089]/10 text-[#45A089] flex items-center justify-center mb-4">
                <Phone className="w-7 h-7" />
              </div>
              <h3 className="font-extrabold text-text-main mb-2">Call Us</h3>
              <p className="text-text-muted text-sm mb-4">Available 10am to 7pm, Monday to Saturday.</p>
              <a href="tel:08047184844" className="text-[#45A089] font-bold hover:underline">080-47184844</a>
            </div>

            <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm flex flex-col items-center text-center">
              <div className="w-14 h-14 rounded-2xl bg-accent-orange/10 text-accent-orange flex items-center justify-center mb-4">
                <Clock className="w-7 h-7" />
              </div>
              <h3 className="font-extrabold text-text-main mb-2">Operating Hours</h3>
              <p className="text-text-muted text-sm">Mon-Sat: 10:00 AM - 7:00 PM</p>
              <p className="text-text-muted text-sm">Sunday: Closed</p>
            </div>
          </div>

          {/* Contact Form / CTA */}
          <div className="lg:col-span-2 bg-white rounded-3xl border border-gray-100 shadow-xl overflow-hidden flex flex-col">
            <div className="bg-primary p-10 text-white">
              <h2 className="text-2xl font-black mb-4">Need immediate assistance?</h2>
              <p className="text-white/80 text-sm leading-relaxed max-w-lg">
                The fastest way to get help is to raise a support ticket through our dashboard. Our specialized agents are assigned based on your query category.
              </p>
              <div className="mt-8">
                <Link href="/login" className="bg-white text-primary font-bold py-4 px-10 rounded-full transition-all hover:scale-105 active:scale-95 inline-block shadow-lg">
                  Raise a Ticket Now
                </Link>
              </div>
            </div>
            <div className="p-10 flex-1 grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center shrink-0 border border-gray-100">
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-text-muted uppercase tracking-wider block mb-1">Headquarters</span>
                    <p className="text-xs text-text-main font-semibold leading-relaxed">
                      163/A, 9th Main Rd, Sector 6, HSR Layout, Bengaluru, Karnataka 560102
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4 pt-4">
                  <div className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center shrink-0 border border-gray-100">
                    <Globe className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-text-muted uppercase tracking-wider block mb-1">Global Presence</span>
                    <p className="text-xs text-text-main font-semibold">
                      Singapore • Dubai • Canada • UK
                    </p>
                  </div>
                </div>
              </div>
              <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100">
                <h4 className="font-extrabold text-sm text-text-main mb-4 flex items-center gap-2">
                  <MessageSquare className="w-4 h-4 text-primary" />
                  Social Support
                </h4>
                <div className="space-y-3">
                  <p className="text-[11px] text-text-muted leading-relaxed">
                    You can also reach out to us on our social handles for quick updates.
                  </p>
                  <div className="flex gap-3">
                    {/* Social icons could go here */}
                    <div className="w-8 h-8 rounded-lg bg-white border border-gray-200 flex items-center justify-center text-xs font-bold text-text-muted hover:border-primary hover:text-primary transition-all cursor-pointer">X</div>
                    <div className="w-8 h-8 rounded-lg bg-white border border-gray-200 flex items-center justify-center text-xs font-bold text-text-muted hover:border-primary hover:text-primary transition-all cursor-pointer">In</div>
                    <div className="w-8 h-8 rounded-lg bg-white border border-gray-200 flex items-center justify-center text-xs font-bold text-text-muted hover:border-primary hover:text-primary transition-all cursor-pointer">Ig</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

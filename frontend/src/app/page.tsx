"use client";
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { 
  ArrowRight, 
  Ticket, 
  Clock, 
  MessageSquare, 
  ShieldCheck, 
  Star, 
  ChevronDown, 
  MapPin, 
  GraduationCap, 
  Award, 
  Building, 
  Users, 
  Laptop, 
  Activity,
  HeartHandshake
} from 'lucide-react';
import Footer from '@/components/Footer';

const LeapLogo = ({ className = "w-8 h-8" }) => (
  <svg className={className} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="40" height="40" rx="10" fill="#4F46E5" />
    <path d="M12 15L20 11L28 15V25L20 29L12 25V15Z" fill="white" opacity="0.2" />
    <path d="M20 13V27M20 13C17 11 13 13 13 15V26C13 24 17 22 20 23M20 13C23 11 27 13 27 15V26C27 24 23 22 20 23" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function Home() {
  const [user, setUser] = useState<any>(null);
  const [showKB, setShowKB] = useState(false);
  const [activeImage, setActiveImage] = useState<'card' | 'student'>('card');

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    }
  }, []);

  const kbLinks = [
    { title: 'Visa Process', href: '/resources/visa' },
    { title: 'University Shortlist', href: '/resources/shortlist' },
    { title: 'Scholarships', href: '/resources/scholarships' },
    { title: 'Loan Guidance', href: '/resources/loans' },
  ];

  return (
    <div className="min-h-screen bg-bg-lavender">
      {/* Landing Nav */}
      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <Link 
            href="/" 
            onClick={(e) => { 
              if (window.location.pathname === '/') { 
                e.preventDefault(); 
                window.scrollTo({ top: 0, behavior: 'smooth' }); 
              } 
            }} 
            className="flex items-center gap-3 cursor-pointer"
          >
            <LeapLogo className="w-10 h-10" />
            <span className="text-xl font-extrabold tracking-tight">
              <span className="text-primary">LEAP</span>
              <span className="text-accent-orange">SCHOLAR</span>
              <span className="text-xs ml-2 font-semibold text-text-muted uppercase tracking-wider">Support</span>
            </span>
          </Link>

          {/* Support Middle Nav Links */}
          <div className="hidden lg:flex items-center gap-7 text-[13px] font-bold text-text-muted">
            <Link href={user ? "/dashboard" : "/login"} className="hover:text-primary cursor-pointer transition-colors">My Tickets</Link>
            
            {/* Knowledge Base Dropdown */}
            <div 
              className="relative group"
              onMouseEnter={() => setShowKB(true)}
              onMouseLeave={() => setShowKB(false)}
            >
              <button className="hover:text-primary cursor-pointer transition-colors flex items-center gap-1 py-4">
                Knowledge Base <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${showKB ? 'rotate-180' : ''}`} />
              </button>
              
              {showKB && (
                <div className="absolute top-full left-0 w-56 bg-white border border-gray-100 rounded-2xl shadow-xl p-3 z-50 animate-slide-up flex flex-col gap-1">
                  {kbLinks.map((link) => (
                    <div 
                      key={link.title} 
                      className="px-4 py-2.5 rounded-xl hover:bg-primary/5 hover:text-primary transition-all text-xs text-text-main"
                    >
                      {link.title}
                    </div>
                  ))}
                </div>
              )}
            </div>

            <a href="#faqs" className="hover:text-primary cursor-pointer transition-colors">FAQs</a>
            <a href="#contact" className="hover:text-primary cursor-pointer transition-colors">Contact Support</a>
            <a href="#status" className="hover:text-primary cursor-pointer transition-colors">System Status</a>
          </div>

          <div className="flex items-center gap-6">
            {user ? (
              <>
                <Link href="/dashboard" className="text-sm font-semibold text-text-main hover:text-primary transition-colors">
                  Dashboard
                </Link>
                <Link href="/dashboard" className="bg-primary hover:bg-primary-hover text-white text-sm font-bold py-2.5 px-6 rounded-full transition-all shadow-md shadow-primary/20 hover:scale-[1.02] active:scale-[0.98]">
                  Go to Panel
                </Link>
              </>
            ) : (
              <Link href="/login" className="bg-primary hover:bg-primary-hover text-white text-sm font-bold py-2.5 px-6 rounded-full transition-all shadow-md shadow-primary/20 hover:scale-[1.02] active:scale-[0.98]">
                Sign in
              </Link>
            )}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-16 lg:py-24 bg-gradient-to-br from-bg-lavender via-white to-bg-lavender">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              <div className="inline-flex items-center gap-2 bg-white px-4 py-1.5 rounded-full border border-gray-100 shadow-sm max-w-max">
                <span className="w-2.5 h-2.5 rounded-full bg-success-teal animate-pulse-ring"></span>
                <span className="text-xs font-bold text-text-muted uppercase tracking-wider">Live & Operational</span>
              </div>
              <h1 className="text-5xl lg:text-6xl font-extrabold text-text-main leading-tight tracking-tight">
                Your student support,<br />
                <span className="brand-heading-italic">starts here</span>
              </h1>
              <p className="text-base text-text-muted max-w-xl leading-relaxed">
                Raise queries regarding university shortlists, scholarship eligibility, loan application, visa process, and system access. Leap Scholar support ensures smooth operations for your study abroad journey.
              </p>

              {/* Trust & Rating Badges */}
              <div className="flex flex-wrap items-center gap-6 py-2">
                <div className="flex items-center gap-1.5 bg-white px-4 py-2 rounded-xl border border-gray-100 shadow-sm">
                  <Star className="w-4 h-4 text-warning-gold fill-current" />
                  <span className="font-extrabold text-text-main text-sm">4.7 / 5</span>
                  <span className="text-[10px] text-[#22C55E] font-black uppercase tracking-wider ml-1">Trustpilot</span>
                </div>
                <div className="flex items-center gap-1.5 bg-white px-4 py-2 rounded-xl border border-gray-100 shadow-sm">
                  <Star className="w-4 h-4 text-warning-gold fill-current" />
                  <span className="font-extrabold text-text-main text-sm">4.6 / 5</span>
                  <span className="text-[10px] text-primary font-black uppercase tracking-wider ml-1">Google</span>
                </div>
                <span className="text-xs font-semibold text-text-muted max-w-[140px]">
                  25K+ aspirants got their query resolved this year.
                </span>
              </div>

              <div className="mt-4">
                <Link href={user ? "/dashboard" : "/login"} className="inline-flex items-center justify-center bg-primary hover:bg-primary-hover text-white font-bold py-4 px-10 rounded-full transition-all shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] duration-150">
                  {user ? "Go to Dashboard" : "Raise a Ticket / Query"}
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
              </div>
            </div>

            {/* Right Illustration */}
            <div className="lg:col-span-5 flex justify-center items-center relative h-[450px]">
              {/* Hexagon shape behind the card */}
              <div className="absolute inset-0 flex justify-center items-center opacity-40">
                <svg className="w-80 h-80 text-primary/10 fill-current animate-spin" style={{ animationDuration: '40s' }} viewBox="0 0 100 100">
                  <polygon points="50 1, 93 25, 93 75, 50 99, 7 75, 7 25" />
                </svg>
              </div>

              {/* Student Portrait Image (Floating) */}
              <div 
                onClick={() => setActiveImage('student')}
                className={`absolute w-[280px] h-[340px] rounded-3xl overflow-hidden shadow-2xl border-4 border-white cursor-pointer transform -rotate-3 hover:rotate-0 transition-all duration-300 ${activeImage === 'student' ? 'z-20 scale-105 shadow-primary/30' : 'z-0 opacity-90 hover:opacity-100'}`}>
                <Image 
                  src="/student.png" 
                  alt="Student Portrait" 
                  fill 
                  className="object-cover"
                />
              </div>

              {/* Floating UVA-style Support Info Card */}
              <div 
                onClick={() => setActiveImage('card')}
                className={`w-full max-w-[280px] bg-white rounded-2xl p-5 shadow-2xl border border-gray-100 absolute bottom-4 right-4 animate-float cursor-pointer transition-all duration-300 ${activeImage === 'card' ? 'z-20 scale-105 shadow-primary/30' : 'z-10 opacity-95 hover:opacity-100'}`}>
                <div className="flex justify-between items-center mb-3">
                  <span className="text-[10px] font-bold text-text-muted uppercase tracking-wider">Leap Helpdesk</span>
                  <span className="bg-[#45A089]/15 text-[#45A089] text-[9px] font-extrabold px-2 py-0.5 rounded-full uppercase tracking-wider">
                    Online
                  </span>
                </div>
                <h3 className="font-extrabold text-sm text-text-main mb-1.5">
                  Admissions Support Desk
                </h3>
                
                {/* Chances Bar / Stats */}
                <div className="mb-3.5">
                  <div className="flex justify-between text-[10px] font-bold text-text-muted mb-1">
                    <span>Resolution Rate</span>
                    <span className="text-primary font-black">98.7%</span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full bg-primary rounded-full" style={{ width: '98.7%' }}></div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 pt-3 border-t border-gray-100">
                  <div>
                    <span className="text-[8px] text-text-muted font-bold block uppercase tracking-wider">Avg Response</span>
                    <span className="text-xs font-black text-text-main block">15 Minutes</span>
                  </div>
                  <div>
                    <span className="text-[8px] text-text-muted font-bold block uppercase tracking-wider">Support Fee</span>
                    <span className="text-xs font-black text-[#B07D2A] block">₹0 Free</span>
                  </div>
                  <div className="col-span-2">
                    <span className="text-[8px] text-text-muted font-bold block uppercase tracking-wider">Active Staff</span>
                    <span className="text-xs font-black text-[#3B82F6] block">45 Experts Online</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-extrabold text-text-main tracking-tight">
              Expert guidance,<br />
              <span className="brand-heading-italic">every step of the way</span>
            </h2>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Card 1 */}
            <Link
              href={user ? "/dashboard" : "/login"}
              className="group border border-gray-100 rounded-2xl overflow-hidden flex flex-col h-full hover:-translate-y-2 hover:shadow-2xl duration-300 ease-in-out cursor-pointer"
            >
              <div className="bg-white p-8 flex items-center justify-center flex-1 min-h-[160px]">
                <div className="w-16 h-16 rounded-xl bg-indigo-50 text-[#4F46E5] flex items-center justify-center shadow-inner group-hover:scale-110 duration-200">
                  <Ticket className="w-8 h-8" />
                </div>
              </div>
              <div className="bg-[#4F46E5] p-6 text-white flex justify-between items-center group-hover:bg-[#4338CA] duration-200 w-full">
                <div>
                  <h3 className="font-extrabold text-base">Raise a Ticket</h3>
                  <p className="text-xs text-white/80 mt-1">Submit support details</p>
                </div>
                <ArrowRight className="w-5 h-5 text-white/80 group-hover:text-white group-hover:translate-x-1 duration-200" />
              </div>
            </Link>

            {/* Card 2 */}
            <Link
              href={user ? "/dashboard" : "/login"}
              className="group border border-gray-100 rounded-2xl overflow-hidden flex flex-col h-full hover:-translate-y-2 hover:shadow-2xl duration-300 ease-in-out cursor-pointer"
            >
              <div className="bg-white p-8 flex items-center justify-center flex-1 min-h-[160px]">
                <div className="w-16 h-16 rounded-xl bg-[#FFFBEB] text-[#B07D2A] flex items-center justify-center shadow-inner group-hover:scale-110 duration-200">
                  <Clock className="w-8 h-8" />
                </div>
              </div>
              <div className="bg-[#B07D2A] p-6 text-white flex justify-between items-center hover:brightness-105 duration-200 w-full">
                <div>
                  <h3 className="font-extrabold text-base">Track Status</h3>
                  <p className="text-xs text-white/80 mt-1">Real-time resolution info</p>
                </div>
                <ArrowRight className="w-5 h-5 text-white/80 group-hover:text-white group-hover:translate-x-1 duration-200" />
              </div>
            </Link>

            {/* Card 3 */}
            <Link
              href={user ? "/dashboard" : "/login"}
              className="group border border-gray-100 rounded-2xl overflow-hidden flex flex-col h-full hover:-translate-y-2 hover:shadow-2xl duration-300 ease-in-out cursor-pointer"
            >
              <div className="bg-white p-8 flex items-center justify-center flex-1 min-h-[160px]">
                <div className="w-16 h-16 rounded-xl bg-[#F0FAF7] text-[#45A089] flex items-center justify-center shadow-inner group-hover:scale-110 duration-200">
                  <MessageSquare className="w-8 h-8" />
                </div>
              </div>
              <div className="bg-[#45A089] p-6 text-white flex justify-between items-center hover:brightness-105 duration-200 w-full">
                <div>
                  <h3 className="font-extrabold text-base">Agent Support</h3>
                  <p className="text-xs text-white/80 mt-1">Direct interactive chat</p>
                </div>
                <ArrowRight className="w-5 h-5 text-white/80 group-hover:text-white group-hover:translate-x-1 duration-200" />
              </div>
            </Link>

            {/* Card 4 */}
            <Link
              href={user ? (user.role === 'ADMIN' ? "/dashboard/admin" : "/dashboard") : "/login"}
              className="group border border-gray-100 rounded-2xl overflow-hidden flex flex-col h-full hover:-translate-y-2 hover:shadow-2xl duration-300 ease-in-out cursor-pointer"
            >
              <div className="bg-white p-8 flex items-center justify-center flex-1 min-h-[160px]">
                <div className="w-16 h-16 rounded-xl bg-blue-50 text-[#3B82F6] flex items-center justify-center shadow-inner group-hover:scale-110 duration-200">
                  <ShieldCheck className="w-8 h-8" />
                </div>
              </div>
              <div className="bg-[#3B82F6] p-6 text-white flex justify-between items-center hover:brightness-105 duration-200 w-full">
                <div>
                  <h3 className="font-extrabold text-base">Admin Control</h3>
                  <p className="text-xs text-white/80 mt-1">Full override panel</p>
                </div>
                <ArrowRight className="w-5 h-5 text-white/80 group-hover:text-white group-hover:translate-x-1 duration-200" />
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Leap Scholar Numbers section (Dark container) */}
      <section className="py-16 bg-[#0B0B1E]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-gradient-to-r from-[#11112D] to-[#17173B] rounded-3xl p-8 lg:p-12 border border-gray-800 shadow-2xl flex flex-col items-center">
            
            {/* Laurels/Badge Header */}
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-[1px] bg-gray-600"></div>
              <Award className="w-6 h-6 text-accent-orange" />
              <h2 className="text-xl lg:text-2xl font-extrabold text-white text-center tracking-tight">
                Numbers that speak for themselves
              </h2>
              <div className="w-10 h-[1px] bg-gray-600"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full mt-4">
              {/* Card 1 */}
              <div className="bg-[#4F46E5] rounded-2xl p-8 text-white flex flex-col items-center text-center shadow-lg border border-indigo-400/20">
                <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white mb-4">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <span className="text-3xl font-black block tracking-tight">150,000+</span>
                <span className="text-sm font-semibold text-white/80 mt-2 block">Successful Admits Supported</span>
              </div>

              {/* Card 2 */}
              <div className="bg-[#1A1A2E] rounded-2xl p-8 text-white flex flex-col items-center text-center shadow-lg border border-gray-800">
                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-accent-orange mb-4">
                  <HeartHandshake className="w-6 h-6" />
                </div>
                <span className="text-3xl font-black block tracking-tight">99.8%</span>
                <span className="text-sm font-semibold text-gray-400 mt-2 block">Customer Satisfaction Score</span>
              </div>

              {/* Card 3 */}
              <div className="bg-[#1A1A2E] rounded-2xl p-8 text-white flex flex-col items-center text-center shadow-lg border border-gray-800">
                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-primary mb-4">
                  <Clock className="w-6 h-6" />
                </div>
                <span className="text-3xl font-black block tracking-tight">15 Mins</span>
                <span className="text-sm font-semibold text-gray-400 mt-2 block">Average Response Time</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Leap Support Centres in India */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16 flex flex-col items-center">
            <div className="w-10 h-10 rounded-full bg-indigo-50 text-primary flex items-center justify-center mb-3">
              <MapPin className="w-5 h-5" />
            </div>
            <h2 className="text-3xl font-extrabold text-text-main tracking-tight">
              Find a Leap centre near you
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {/* Delhi */}
            <div className="bg-[#F0FAF7] border border-[#d1f2e9] rounded-2xl p-6 flex flex-col items-center text-center hover:scale-105 transition-transform duration-200">
              <div className="w-12 h-12 rounded-full bg-[#dcfce7] text-[#45A089] flex items-center justify-center mb-4 font-black">
                D
              </div>
              <span className="text-sm font-extrabold text-text-main">Delhi</span>
            </div>

            {/* Bangalore */}
            <div className="bg-[#FFFBEB] border border-[#fef3c7] rounded-2xl p-6 flex flex-col items-center text-center hover:scale-105 transition-transform duration-200">
              <div className="w-12 h-12 rounded-full bg-[#fef3c7] text-[#B07D2A] flex items-center justify-center mb-4 font-black">
                B
              </div>
              <span className="text-sm font-extrabold text-text-main">Bangalore</span>
            </div>

            {/* Ludhiana */}
            <div className="bg-[#FDF2F8] border border-[#fce7f3] rounded-2xl p-6 flex flex-col items-center text-center hover:scale-105 transition-transform duration-200">
              <div className="w-12 h-12 rounded-full bg-[#fce7f3] text-[#EC4899] flex items-center justify-center mb-4 font-black">
                L
              </div>
              <span className="text-sm font-extrabold text-text-main">Ludhiana</span>
            </div>

            {/* Jaipur */}
            <div className="bg-[#FAF5F0] border border-[#eddcd2] rounded-2xl p-6 flex flex-col items-center text-center hover:scale-105 transition-transform duration-200">
              <div className="w-12 h-12 rounded-full bg-[#eddcd2] text-[#A16207] flex items-center justify-center mb-4 font-black">
                J
              </div>
              <span className="text-sm font-extrabold text-text-main">Jaipur</span>
            </div>

            {/* Kolkata */}
            <div className="bg-[#EFF6FF] border border-[#dbeafe] rounded-2xl p-6 flex flex-col items-center text-center hover:scale-105 transition-transform duration-200">
              <div className="w-12 h-12 rounded-full bg-[#dbeafe] text-[#3B82F6] flex items-center justify-center mb-4 font-black">
                K
              </div>
              <span className="text-sm font-extrabold text-text-main">Kolkata</span>
            </div>

            {/* Pune */}
            <div className="bg-[#F0FDF4] border border-[#dcfce7] rounded-2xl p-6 flex flex-col items-center text-center hover:scale-105 transition-transform duration-200">
              <div className="w-12 h-12 rounded-full bg-[#dcfce7] text-[#14B8A6] flex items-center justify-center mb-4 font-black">
                P
              </div>
              <span className="text-sm font-extrabold text-text-main">Pune</span>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs Section */}
      <section id="faqs" className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-extrabold text-text-main tracking-tight">Frequently Asked Questions</h2>
          </div>
          <div className="space-y-4">
            {[
              { q: "How do I raise a ticket?", a: "Simply click on the 'Raise a Ticket / Query' button, sign in to your account, and fill out the issue form. Our agents will pick it up shortly." },
              { q: "What is the average response time?", a: "Our dedicated support desk maintains an average response time of 15 minutes for new queries." },
              { q: "Is the support service free?", a: "Yes, our Admissions Support Desk is completely free of charge for all Leap Scholar aspirants." },
              { q: "Can I chat directly with an agent?", a: "Yes, once a ticket is assigned, you can view the agent's details and communicate through our support portal." }
            ].map((faq, i) => (
              <div key={i} className="bg-gray-50 border border-gray-100 rounded-2xl p-6">
                <h3 className="font-extrabold text-text-main text-base mb-2">{faq.q}</h3>
                <p className="text-sm text-text-muted">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Support Section */}
      <section id="contact" className="py-20 bg-bg-lavender">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-extrabold text-text-main tracking-tight mb-4">Contact Support</h2>
          <p className="text-text-muted text-sm mb-8">Need immediate assistance outside of our ticketing system? Reach out to us directly.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
            <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm flex flex-col items-center hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-indigo-50 text-primary rounded-full flex items-center justify-center mb-4">
                <MessageSquare className="w-6 h-6" />
              </div>
              <h3 className="font-extrabold text-text-main mb-1">Email Us</h3>
              <p className="text-sm text-text-muted">support@leapscholar.com</p>
            </div>
            <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm flex flex-col items-center hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-indigo-50 text-primary rounded-full flex items-center justify-center mb-4">
                <Clock className="w-6 h-6" />
              </div>
              <h3 className="font-extrabold text-text-main mb-1">Working Hours</h3>
              <p className="text-sm text-text-muted">Mon-Sun: 9 AM - 8 PM</p>
            </div>
          </div>
        </div>
      </section>

      {/* System Status Section */}
      <section id="status" className="py-20 bg-white border-t border-gray-100">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 bg-success-teal/10 px-4 py-2 rounded-full mb-6 border border-success-teal/20">
            <span className="w-2.5 h-2.5 rounded-full bg-success-teal animate-pulse-ring"></span>
            <span className="text-xs font-bold text-success-teal uppercase tracking-wider">All Systems Operational</span>
          </div>
          <h2 className="text-3xl font-extrabold text-text-main tracking-tight mb-8">System Status</h2>
          
          <div className="bg-white border border-gray-100 shadow-sm rounded-2xl overflow-hidden text-left">
            <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
              <span className="font-extrabold text-sm text-text-main">Ticketing Portal</span>
              <span className="text-xs font-bold text-success-teal bg-success-teal/10 px-2.5 py-1 rounded-full">Operational</span>
            </div>
            <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
              <span className="font-extrabold text-sm text-text-main">Knowledge Base</span>
              <span className="text-xs font-bold text-success-teal bg-success-teal/10 px-2.5 py-1 rounded-full">Operational</span>
            </div>
            <div className="p-4 flex justify-between items-center bg-gray-50/50">
              <span className="font-extrabold text-sm text-text-main">Authentication Services</span>
              <span className="text-xs font-bold text-success-teal bg-success-teal/10 px-2.5 py-1 rounded-full">Operational</span>
            </div>
          </div>
          <p className="text-xs text-text-muted mt-6">Last updated: Just now</p>
        </div>
      </section>

      {/* Ready to take the leap */}
      <section className="bg-bg-lavender py-12 px-6 border-t border-gray-150">
        <div className="max-w-4xl mx-auto bg-white rounded-3xl p-8 lg:p-12 shadow-xl border border-gray-150 text-center flex flex-col items-center gap-6">
          <h2 className="text-3xl font-black text-text-main tracking-tight leading-tight">
            Ready to take the leap?
          </h2>
          <p className="text-text-muted max-w-lg leading-relaxed text-sm">
            Connect with India's finest study abroad counsellors and our support team. Raise a ticket now and resolve your queries.
          </p>
          <Link href={user ? "/dashboard" : "/login"} className="inline-flex items-center justify-center bg-primary hover:bg-primary-hover text-white font-bold py-3.5 px-8 rounded-full transition-all shadow-md shadow-primary/20 hover:scale-[1.02] active:scale-[0.98]">
            Raise your query
          </Link>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}

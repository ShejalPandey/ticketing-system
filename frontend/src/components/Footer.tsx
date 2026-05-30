"use client";
import React, { useState } from 'react';
import { ChevronDown, Ticket } from 'lucide-react';

const YoutubeIcon = () => (
  <svg className="w-4.5 h-4.5 fill-current" viewBox="0 0 24 24">
    <path d="M23.498 6.163a3.003 3.003 0 0 0-2.11-2.11C19.517 3.545 12 3.545 12 3.545s-7.516 0-9.387.507a3.003 3.003 0 0 0-2.11 2.11C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 0 0 2.11 2.11c1.871.507 9.387.507 9.387.507s7.517 0 9.387-.507a3.003 3.003 0 0 0 2.11-2.11C24 15.967 24 12 24 12s0-3.967-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
  </svg>
);

const XIcon = () => (
  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
);

const InstagramIcon = () => (
  <svg className="w-4.5 h-4.5 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
  </svg>
);

const LinkedinIcon = () => (
  <svg className="w-4.5 h-4.5 fill-current" viewBox="0 0 24 24">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z"/>
  </svg>
);

const FacebookIcon = () => (
  <svg className="w-4.5 h-4.5 fill-current" viewBox="0 0 24 24">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
);

export default function Footer() {
  const [openAccordions, setOpenAccordions] = useState<Set<string>>(new Set());

  const toggleAccordion = (name: string) => {
    setOpenAccordions(prev => {
      const next = new Set(prev);
      if (next.has(name)) {
        next.delete(name);
      } else {
        next.add(name);
      }
      return next;
    });
  };

  const accordionItems = [
    {
      title: 'IELTS Test Center',
      content: ['Bangalore Test Center', 'Delhi Test Center', 'Mumbai Test Center', 'Hyderabad Test Center', 'Chennai Test Center', 'Pune Test Center']
    },
    {
      title: 'Calculators',
      content: ['Cost of Living Calculator', 'Education Loan EMI Calculator', 'IELTS Score Calculator', 'Study Abroad Cost Calculator']
    },
    {
      title: 'LOR & SOP',
      content: ['SOP Writing Guide', 'LOR Samples & Writing Guide', 'Statement of Purpose Examples', 'Letter of Recommendation Formats']
    },
    {
      title: 'Other Exams',
      content: ['GRE Exam Prep', 'GMAT Exam Structure', 'SAT Registration Guide', 'TOEFL Test Centers', 'PTE Academic Guide']
    },
    {
      title: 'Free Counselling',
      content: ['Book a Free Consultation', 'USA Admissions Counselling', 'UK University Shortlisting', 'Canada Visa Guidance']
    },
    {
      title: 'IELTS Coaching',
      content: ['IELTS Online Classes', 'Speaking Interactive Practice', 'Reading Prep Course', 'Writing Corrective Feedback']
    },
    {
      title: 'Top Universities',
      content: ['Harvard University', 'University of Oxford', 'University of Toronto', 'University of Melbourne', 'Trinity College Dublin']
    },
    {
      title: 'Study Abroad Intakes',
      content: ['Fall 2026 Intake Guide', 'Spring 2027 Intake Timeline', 'Summer Short-term Intakes']
    },
    {
      title: 'Cue Card Categories',
      content: ['Describe a Person', 'Describe an Event or Experience', 'Describe a Place or Location', 'Describe an Object']
    },
    {
      title: 'IELTS',
      content: ['IELTS Academic Syllabus', 'IELTS General Training Syllabus', 'IELTS Band Score Chart']
    },
    {
      title: 'IELTS Practice Test',
      content: ['Free Full Mock Test', 'Listening Practice Tests', 'Speaking Simulation Tools']
    },
    {
      title: 'IELTS Writing Task 1 Categories',
      content: ['Line Graphs & Trends', 'Bar Charts & Comparisons', 'Pie Charts & Distributions', 'Process Diagrams & Layouts']
    },
    {
      title: 'IELTS Writing Task 2 Categories',
      content: ['Agree or Disagree Essays', 'Discussion Essays', 'Advantages & Disadvantages Essays', 'Problem & Solution Essays']
    },
    {
      title: 'Duolingo English Test',
      content: ['DET Prep Material', 'DET to IELTS Score Mapping', 'DET Question Patterns']
    }
  ];

  return (
    <footer className="bg-[#11111E] text-[#9ca3af] text-xs pt-16 pb-12 px-6 border-t border-gray-800">
      <div className="max-w-7xl mx-auto flex flex-col gap-12">
        {/* Top Section: Branding, Socials, Apps, Links */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left Block: Logo, Socials, Badges, Contacts */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            {/* Logo */}
            <div className="flex items-center gap-3 text-white">
              <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center text-white shadow-md shadow-primary/20">
                <Ticket className="w-5 h-5 text-white" />
              </div>
              <span className="text-lg font-black tracking-tight">
                <span className="text-white">LEAP</span>
                <span className="text-[#F5A623]">SCHOLAR</span>
              </span>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-3">
              <a href="https://www.youtube.com/leapscholar" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full bg-gray-800 text-gray-400 hover:text-white hover:bg-primary transition-all flex items-center justify-center">
                <YoutubeIcon />
              </a>
              <a href="https://x.com/leapscholar" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full bg-gray-800 text-gray-400 hover:text-white hover:bg-primary transition-all flex items-center justify-center">
                <XIcon />
              </a>
              <a href="https://www.instagram.com/leapscholar" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full bg-gray-800 text-gray-400 hover:text-white hover:bg-primary transition-all flex items-center justify-center">
                <InstagramIcon />
              </a>
              <a href="https://www.linkedin.com/company/leap-global-education/posts/?feedView=all" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full bg-gray-800 text-gray-400 hover:text-white hover:bg-primary transition-all flex items-center justify-center">
                <LinkedinIcon />
              </a>
              <a href="https://www.facebook.com/leapscholar" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full bg-gray-800 text-gray-400 hover:text-white hover:bg-primary transition-all flex items-center justify-center">
                <FacebookIcon />
              </a>
            </div>

            <p className="text-[10px] text-gray-500">© 2026 Leap Scholar. All rights reserved</p>

            {/* App Store Badges */}
            <div className="flex flex-col gap-4">
              <div>
                <span className="block text-[10px] font-bold text-gray-400 mb-2 uppercase tracking-wider">Download Study Abroad App</span>
                <div className="flex flex-wrap gap-2">
                  {/* Google Play */}
                  <a href="https://play.google.com/store/apps/details?id=com.leapscholar.app" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-[#1A1A2E] border border-gray-700 hover:border-gray-500 transition-colors px-3 py-1.5 rounded-lg text-white font-semibold">
                    <svg className="w-4 h-4 fill-current text-white" viewBox="0 0 24 24">
                      <path d="M5,3.22V20.78c0,0.47,0.3,0.85,0.76,0.96l10.35-10.35L5.76,2.26C5.3,2.37,5,2.75,5,3.22M17.2,12l2.9-2.9L6.9,3.75,17.2,12M17.2,12l-10.3,8.25L20.1,14.9,17.2,12M20.93,11.39l-3.03-1.73-2.1,2.34,2.1,2.34,3.03-1.73A0.73,0.73,0,0,0,20.93,11.39Z" />
                    </svg>
                    <div className="text-left leading-none">
                      <span className="block text-[8px] text-gray-400 font-normal">GET IT ON</span>
                      <span className="text-xs font-bold">Google Play</span>
                    </div>
                  </a>

                  {/* App Store */}
                  <a href="https://apps.apple.com/in/app/leapscholar-study-abroad-app/id1618752229" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-[#1A1A2E] border border-gray-700 hover:border-gray-500 transition-colors px-3 py-1.5 rounded-lg text-white font-semibold">
                    <svg className="w-4 h-4 fill-current text-white" viewBox="0 0 24 24">
                      <path d="M18.71,19.5C17.88,20.74,17,21.95,15.66,22c-1.31,0-1.72-.8-3.22-.8s-2,.78-3.24.82c-1.34.05-2.28-1.26-3.12-2.48C4.38,17,3.13,12.39,4.9,9.3c.88-1.54,2.46-2.52,4.19-2.55,1.31,0,2.55.91,3.35.91s2.26-1.12,3.82-.96a5.37,5.37,0,0,1,4.19,2.27,5.17,5.17,0,0,0-2.5,4.45c0,3.53,2.88,4.76,2.91,4.78C20.85,18.25,19.78,19.5,18.71,19.5M15.9,5.88a5.21,5.21,0,0,0,1.2-3.76,5.27,5.27,0,0,0-3.44,1.76,5,5,0,0,0-1.23,3.67A4.42,4.42,0,0,0,15.9,5.88Z" />
                    </svg>
                    <div className="text-left leading-none">
                      <span className="block text-[8px] text-gray-400 font-normal">Download on the</span>
                      <span className="text-xs font-bold">App Store</span>
                    </div>
                  </a>
                </div>
              </div>

              <div>
                <span className="block text-[10px] font-bold text-gray-400 mb-2 uppercase tracking-wider">Download IELTS Prep App</span>
                <div className="flex">
                  {/* Google Play */}
                  <a href="https://leapscholar.com/exams/ielts/preparation-online?_branch_match_id=1567494919068379824&utm_medium=marketing&_branch_referrer=H4sIAAAAAAAAA8soKSkottLXz0lNLMhMzSkp1kssKNDLyczL1s8vSM2zrytKTUstKsrMS49PKsovL04tsnXOKMrPTQUAtvBu%2BTkAAAA%3D" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-[#1A1A2E] border border-gray-700 hover:border-gray-500 transition-colors px-3 py-1.5 rounded-lg text-white font-semibold">
                    <svg className="w-4 h-4 fill-current text-white" viewBox="0 0 24 24">
                      <path d="M5,3.22V20.78c0,0.47,0.3,0.85,0.76,0.96l10.35-10.35L5.76,2.26C5.3,2.37,5,2.75,5,3.22M17.2,12l2.9-2.9L6.9,3.75,17.2,12M17.2,12l-10.3,8.25L20.1,14.9,17.2,12M20.93,11.39l-3.03-1.73-2.1,2.34,2.1,2.34,3.03-1.73A0.73,0.73,0,0,0,20.93,11.39Z" />
                    </svg>
                    <div className="text-left leading-none">
                      <span className="block text-[8px] text-gray-400 font-normal">GET IT ON</span>
                      <span className="text-xs font-bold">Google Play</span>
                    </div>
                  </a>
                </div>
              </div>
            </div>

            {/* Contacts Info */}
            <div className="flex flex-col gap-2 pt-2 text-[11px]">
              <span className="font-extrabold text-white text-xs uppercase tracking-wider">Contact us</span>
              <p>Call us on: <span className="text-white font-semibold">080-47184844</span> (10am to 7pm)</p>
              <p>Whatsapp us on: <span className="text-white font-semibold">6364878385</span></p>
              <p>Mail us on: <span className="text-white font-semibold hover:underline">contact@leapscholar.com</span></p>
            </div>
          </div>

          {/* Right Links Grid */}
          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-8">
            {/* Column 1 */}
            <div className="flex flex-col gap-8">
              <div className="flex flex-col gap-2.5">
                <span className="font-bold text-white uppercase tracking-wider text-xs">Countries</span>
                <ul className="flex flex-col gap-2">
                  <li><a href="https://leapscholar.com/usa" target="_blank" rel="noopener noreferrer" className="hover:text-white hover:underline underline-offset-4 decoration-white/30 transition-all">USA</a></li>
                  <li><a href="https://leapscholar.com/uk" target="_blank" rel="noopener noreferrer" className="hover:text-white hover:underline underline-offset-4 decoration-white/30 transition-all">UK</a></li>
                  <li><a href="https://leapscholar.com/canada" target="_blank" rel="noopener noreferrer" className="hover:text-white hover:underline underline-offset-4 decoration-white/30 transition-all">Canada</a></li>
                  <li><a href="https://leapscholar.com/australia" target="_blank" rel="noopener noreferrer" className="hover:text-white hover:underline underline-offset-4 decoration-white/30 transition-all">Australia</a></li>
                  <li><a href="https://leapscholar.com/ireland" target="_blank" rel="noopener noreferrer" className="hover:text-white hover:underline underline-offset-4 decoration-white/30 transition-all">Ireland</a></li>
                </ul>
              </div>

              <div className="flex flex-col gap-2.5">
                <span className="font-bold text-white uppercase tracking-wider text-xs">Top Universities</span>
                <ul className="flex flex-col gap-2">
                  <li><a href="https://leapscholar.com/usa/universities-colleges-list" target="_blank" rel="noopener noreferrer" className="hover:text-white hover:underline underline-offset-4 decoration-white/30 transition-all">Top Universities in USA</a></li>
                  <li><a href="https://leapscholar.com/uk/universities-colleges-list" target="_blank" rel="noopener noreferrer" className="hover:text-white hover:underline underline-offset-4 decoration-white/30 transition-all">Top Universities in UK</a></li>
                  <li><a href="https://leapscholar.com/canada/universities-colleges-list" target="_blank" rel="noopener noreferrer" className="hover:text-white hover:underline underline-offset-4 decoration-white/30 transition-all">Top Universities in Canada</a></li>
                  <li><a href="https://leapscholar.com/australia/universities-colleges-list" target="_blank" rel="noopener noreferrer" className="hover:text-white hover:underline underline-offset-4 decoration-white/30 transition-all">Top Universities in Australia</a></li>
                  <li><a href="https://leapscholar.com/ireland/universities-colleges-list" target="_blank" rel="noopener noreferrer" className="hover:text-white hover:underline underline-offset-4 decoration-white/30 transition-all">Top Universities in Ireland</a></li>
                </ul>
              </div>
            </div>

            {/* Column 2 */}
            <div className="flex flex-col gap-8">
              <div className="flex flex-col gap-2.5">
                <span className="font-bold text-white uppercase tracking-wider text-xs">Company</span>
                <ul className="flex flex-col gap-2">
                  <li><a href="https://leapscholar.com/about-us" target="_blank" rel="noopener noreferrer" className="hover:text-white hover:underline underline-offset-4 decoration-white/30 transition-all">About Us</a></li>
                  <li><a href="#" className="hover:text-white hover:underline underline-offset-4 decoration-white/30 transition-all">Careers</a></li>
                  <li><a href="#" className="hover:text-white hover:underline underline-offset-4 decoration-white/30 transition-all">Leap in the news!</a></li>
                </ul>
              </div>

              <div className="flex flex-col gap-2.5">
                <span className="font-bold text-white uppercase tracking-wider text-xs">Our Partners</span>
                <ul className="flex flex-col gap-2">
                  <li><a href="https://yocket.com/" target="_blank" rel="noopener noreferrer" className="hover:text-white hover:underline underline-offset-4 decoration-white/30 transition-all">Yocket study abroad</a></li>
                  <li><a href="https://www.geebeeworld.com/" target="_blank" rel="noopener noreferrer" className="hover:text-white hover:underline underline-offset-4 decoration-white/30 transition-all">GEEBEE</a></li>
                </ul>
              </div>
            </div>

            {/* Column 3 */}
            <div className="flex flex-col gap-8">
              <div className="flex flex-col gap-2.5">
                <span className="font-bold text-white uppercase tracking-wider text-xs">Our Offerings</span>
                <ul className="flex flex-col gap-2">
                  <li><a href="https://leapscholar.com/ielts-free-online-coaching" target="_blank" rel="noopener noreferrer" className="hover:text-white hover:underline underline-offset-4 decoration-white/30 transition-all">Free IELTS Masterclass</a></li>
                  <li><a href="https://leapscholar.com/counsellors" target="_blank" rel="noopener noreferrer" className="hover:text-white hover:underline underline-offset-4 decoration-white/30 transition-all">Talk to a counsellor</a></li>
                  <li><a href="#" className="hover:text-white hover:underline underline-offset-4 decoration-white/30 transition-all">Twinning Programs</a></li>
                  <li><a href="https://leapscholar.com/cost-calculator" target="_blank" rel="noopener noreferrer" className="hover:text-white hover:underline underline-offset-4 decoration-white/30 transition-all">Cost Calculator</a></li>
                  <li><a href="https://leapscholar.com/blog/" target="_blank" rel="noopener noreferrer" className="hover:text-white hover:underline underline-offset-4 decoration-white/30 transition-all">Blog</a></li>
                  <li><a href="https://leapscholar.com/blog/study-abroad-knowledge-center-sitemap/" target="_blank" rel="noopener noreferrer" className="hover:text-white hover:underline underline-offset-4 decoration-white/30 transition-all">Study Abroad Knowledge Center</a></li>
                  <li><a href="https://leapscholar.com/events" target="_blank" rel="noopener noreferrer" className="hover:text-white hover:underline underline-offset-4 decoration-white/30 transition-all">Events</a></li>
                </ul>
              </div>

              <div className="flex flex-col gap-2.5">
                <span className="font-bold text-white uppercase tracking-wider text-xs">Testimonials</span>
                <ul className="flex flex-col gap-2">
                  <li><a href="https://leapscholar.com/testimonials/ielts" target="_blank" rel="noopener noreferrer" className="hover:text-white hover:underline underline-offset-4 decoration-white/30 transition-all">IELTS</a></li>
                  <li><a href="https://leapscholar.com/testimonials/scholar" target="_blank" rel="noopener noreferrer" className="hover:text-white hover:underline underline-offset-4 decoration-white/30 transition-all">Counselling</a></li>
                </ul>
              </div>
            </div>

            {/* Column 4 */}
            <div className="flex flex-col gap-8">
              <div className="flex flex-col gap-2.5">
                <span className="font-bold text-white uppercase tracking-wider text-xs">Our Products</span>
                <ul className="flex flex-col gap-2">
                  <li><a href="https://leapfinance.com/" target="_blank" rel="noopener noreferrer" className="hover:text-white hover:underline underline-offset-4 decoration-white/30 transition-all">LeapFinance</a></li>
                  <li><a href="#" className="hover:text-white hover:underline underline-offset-4 decoration-white/30 transition-all">LeapAdvantage</a></li>
                  <li><a href="https://leapscholar.com/exams/ielts/preparation-online" target="_blank" rel="noopener noreferrer" className="hover:text-white hover:underline underline-offset-4 decoration-white/30 transition-all">IELTS Prep by LeapScholar</a></li>
                </ul>
              </div>

              <div className="flex flex-col gap-2.5">
                <span className="font-bold text-white uppercase tracking-wider text-xs">Exam Information</span>
                <ul className="flex flex-col gap-2">
                  <li><a href="https://leapscholar.com/exams/ielts?flow=footer" target="_blank" rel="noopener noreferrer" className="hover:text-white hover:underline underline-offset-4 decoration-white/30 transition-all">IELTS</a></li>
                  <li><a href="https://leapscholar.com/exams/toefl?flow=footer" target="_blank" rel="noopener noreferrer" className="hover:text-white hover:underline underline-offset-4 decoration-white/30 transition-all">TOEFL</a></li>
                  <li><a href="https://leapscholar.com/exams/sat?flow=footer" target="_blank" rel="noopener noreferrer" className="hover:text-white hover:underline underline-offset-4 decoration-white/30 transition-all">SAT</a></li>
                  <li><a href="https://leapscholar.com/exams/pte?flow=footer" target="_blank" rel="noopener noreferrer" className="hover:text-white hover:underline underline-offset-4 decoration-white/30 transition-all">PTE</a></li>
                  <li><a href="https://leapscholar.com/exams/duolingo?flow=footer" target="_blank" rel="noopener noreferrer" className="hover:text-white hover:underline underline-offset-4 decoration-white/30 transition-all">DET</a></li>
                  <li><a href="https://leapscholar.com/exams/gre?flow=footer" target="_blank" rel="noopener noreferrer" className="hover:text-white hover:underline underline-offset-4 decoration-white/30 transition-all">GRE</a></li>
                  <li><a href="https://leapscholar.com/exams/gmat?flow=footer" target="_blank" rel="noopener noreferrer" className="hover:text-white hover:underline underline-offset-4 decoration-white/30 transition-all">GMAT</a></li>
                </ul>
              </div>
            </div>
          </div>

        </div>

        {/* Divider */}
        <hr className="border-gray-800 my-4" />

        {/* Accordions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {accordionItems.map((item) => {
            const isOpen = openAccordions.has(item.title);
            return (
              <div key={item.title} className="relative">
                <div className={`flex flex-col border border-gray-800 rounded-lg bg-[#161624] transition-all duration-200 ${isOpen ? 'ring-1 ring-primary/30' : ''}`}>
                  <button
                    onClick={() => toggleAccordion(item.title)}
                    className="flex items-center justify-between w-full px-4 py-3 text-left font-semibold text-white hover:bg-gray-800 transition-colors cursor-pointer"
                  >
                    <span>{item.title}</span>
                    <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
                  </button>
                  
                  {isOpen && (
                    <div className="absolute top-[calc(100%+4px)] left-0 w-full bg-[#161624]/95 backdrop-blur-md border border-gray-800 rounded-lg p-4 z-[100] shadow-2xl flex flex-col gap-2 text-gray-400 animate-in fade-in slide-in-from-top-1 duration-200">
                      {item.content.map((sub, idx) => (
                        <a key={idx} href="#" className="hover:text-white hover:underline underline-offset-4 decoration-white/30 transition-all block text-[11px] py-1 border-b border-gray-800/50 last:border-0">
                          {sub}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Divider */}
        <hr className="border-gray-800 my-4" />

        {/* Bottom Section: Address Locations */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-[10px] leading-relaxed text-gray-500">
          <div className="flex flex-col gap-1.5">
            <span className="font-bold text-gray-300 text-xs block">HQ - BANGALORE</span>
            <p>163/A, 9th Main Rd, Sector 6, HSR Layout, Bengaluru, Karnataka 560102</p>
          </div>

          <div className="flex flex-col gap-1.5">
            <span className="font-bold text-gray-300 text-xs block">Branch Office (Bangalore)</span>
            <p>No 144, 3rd floor, Shubharam Complex, Mahatma Gandhi Rd, near Metro Station Trinity, above HDFC Bank, Craig Park Layout, Ashok Nagar, Bengaluru, Karnataka 560001</p>
            <p>Contact Number: <span className="text-gray-400 font-semibold">+919663730932</span></p>
          </div>

          <div className="flex flex-col gap-1.5">
            <span className="font-bold text-gray-300 text-xs block">Singapore (International)</span>
            <p>11 Collyer Quay #17-00 The Arcade, 049317, Singapore</p>
          </div>

          <div className="flex flex-col gap-1.5">
            <span className="font-bold text-gray-300 text-xs block">UAE (International)</span>
            <p>Office 1106, Arenco Tower, Sheikh Zayed Road, Media City Dubai - 3087, UAE</p>
            <p>Contact Number: <span className="text-gray-400 font-semibold">+971 501501220</span></p>
          </div>
        </div>

      </div>
    </footer>
  );
}

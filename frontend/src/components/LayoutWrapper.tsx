"use client";
import React, { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import Sidebar from './Sidebar';
import Navbar from './Navbar';
import Footer from './Footer';

export default function LayoutWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div className="min-h-screen bg-bg-lavender">{children}</div>;
  }

  const isDashboard = pathname.startsWith('/dashboard');

  if (isDashboard) {
    return (
      <div className="flex min-h-screen bg-bg-lavender">
        <Sidebar />
        <div className="flex-1 flex flex-col min-w-0">
          <Navbar />
          <div className="flex-1 overflow-y-auto flex flex-col">
            <main className="flex-1 p-6 md:p-8 animate-fade-in">
              {children}
            </main>
            <Footer />
          </div>
        </div>
      </div>
    );
  }

  return <div className="min-h-screen bg-bg-lavender">{children}</div>;
}

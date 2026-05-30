"use client";
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { LayoutDashboard, UserCog, LogOut, Ticket, BarChart3, Users, GitGraph } from 'lucide-react';
import Tooltip from '@/components/Tooltip';

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    setMounted(true);
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.dispatchEvent(new Event('storage'));
    router.push('/');
  };

  if (!mounted || !user) return null;

  const getFirstLetter = (name: string) => {
    return name ? name.charAt(0).toUpperCase() : 'U';
  };

  const navItems = [
    {
      label: 'Analytics',
      href: '/dashboard',
      icon: BarChart3,
      roles: ['ADMIN'],
      tooltip: 'View system-wide analytics and performance'
    },
    {
      label: 'My Queue',
      href: '/dashboard',
      icon: LayoutDashboard,
      roles: ['SUPPORT_AGENT'],
      tooltip: 'View your agent queue and personal metrics'
    },
    {
      label: 'My Tickets',
      href: '/dashboard',
      icon: Ticket,
      roles: ['USER'],
      tooltip: 'View and manage your support tickets'
    },
    {
      label: 'All Tickets',
      href: '/dashboard/tickets',
      icon: Ticket,
      roles: ['ADMIN', 'SUPPORT_AGENT'],
      tooltip: 'Browse the complete ticket queue'
    },
    {
      label: 'Team Members',
      href: '/dashboard/members',
      icon: Users,
      roles: ['ADMIN', 'SUPPORT_AGENT'],
      tooltip: 'View team directory and manage users'
    },
    {
      label: 'Workflows',
      href: '/dashboard/admin/workflows',
      icon: GitGraph,
      roles: ['ADMIN'],
      tooltip: 'Visualize and manage ticket processing workflows'
    }
  ];

  const LeapLogo = ({ className = "w-8 h-8" }: { className?: string }) => (
    <svg className={className} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="40" height="40" rx="10" fill="#4F46E5" />
      <path d="M12 15L20 11L28 15V25L20 29L12 25V15Z" fill="white" opacity="0.2" />
      <path d="M20 13V27M20 13C17 11 13 13 13 15V26C13 24 17 22 20 23M20 13C23 11 27 13 27 15V26C27 24 23 22 20 23" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );

  return (
    <aside className="w-64 bg-white border-r border-gray-100 flex flex-col h-screen sticky top-0 z-40">
      {/* Brand logo */}
      <div className="h-20 px-6 border-b border-gray-100 flex items-center gap-3">
        <LeapLogo className="w-9 h-9" />
        <span className="text-base font-extrabold tracking-tight">
          <span className="text-primary">LEAP</span>
          <span className="text-accent-orange">SCHOLAR</span>
        </span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-6 flex flex-col gap-1.5">
        {navItems
          .filter(item => item.roles.includes(user.role))
          .map(item => {
            const isActive = pathname === item.href;
            const Icon = item.icon;

            return (
              <Tooltip text={item.tooltip} position="bottom" key={item.href}>
                <Link
                  href={item.href}
                  className={`flex items-center gap-3 px-4 py-3 text-sm font-semibold rounded-xl transition-all duration-150 ${
                    isActive
                      ? 'bg-primary text-white shadow-md shadow-primary/20'
                      : 'text-text-muted hover:bg-primary/5 hover:text-primary border-l-3 border-transparent hover:border-primary'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </Link>
              </Tooltip>
            );
          })}
      </nav>

      {/* User profile card & Logout */}
      <div className="p-4 border-t border-gray-100 flex flex-col gap-3 bg-gray-50/50">
        <div className="flex items-center gap-3 px-2">
          <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary font-extrabold flex items-center justify-center border border-primary/25">
            {getFirstLetter(user.name)}
          </div>
          <div className="overflow-hidden flex-1">
            <span className="text-sm font-bold text-text-main block truncate">{user.name}</span>
            <span className="inline-block bg-primary/10 text-primary text-[10px] font-extrabold px-2 py-0.5 rounded-md uppercase tracking-wider mt-0.5">
              {user.role}
            </span>
          </div>
        </div>

        <Tooltip text="Log out of your account" position="top">
          <button
            onClick={handleLogout}
            className="flex items-center justify-center gap-2 w-full py-2.5 px-4 text-xs font-bold text-urgent-red hover:bg-urgent-red/5 rounded-xl transition-all border border-transparent hover:border-urgent-red/20 duration-150"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </Tooltip>
      </div>
    </aside>
  );
}

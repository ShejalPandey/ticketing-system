"use client";
import React, { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { Bell, User } from 'lucide-react';
import Tooltip from '@/components/Tooltip';

const INITIAL_NOTIFICATIONS = [
  { id: 1, title: 'Database replication lag resolved', subtitle: '10 minutes ago • System', isRead: false },
  { id: 2, title: 'New comment on Ticket #104', subtitle: '45 minutes ago • Support Agent', isRead: false },
  { id: 3, title: 'Ticket #102 assigned to you', subtitle: '2 hours ago • Admin Panel', isRead: false },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);
  const [user, setUser] = useState<any>(null);
  
  // Menu dropdown states
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [notifications, setNotifications] = useState<any[]>([]);

  useEffect(() => {
    setMounted(true);
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
      loadNotifications();
    }

    const handleTicketCreated = () => loadNotifications();
    window.addEventListener('ticket-created', handleTicketCreated);
    return () => window.removeEventListener('ticket-created', handleTicketCreated);
  }, []);

  const loadNotifications = async () => {
    try {
      // @ts-ignore
      const { fetchWithAuth } = await import('@/lib/api');
      const data = await fetchWithAuth('/notifications');
      setNotifications(data);
    } catch (err) {
      console.error('Failed to load notifications', err);
    }
  };

  const hasUnread = notifications.some(n => !n.read);

  const markAllRead = async () => {
    try {
      // @ts-ignore
      const { fetchWithAuth } = await import('@/lib/api');
      await fetchWithAuth('/notifications/read-all', { method: 'PUT' });
      const updated = notifications.map(n => ({ ...n, read: true }));
      setNotifications(updated);
      setShowNotifications(false);
    } catch (err) {
      console.error(err);
    }
  };

  const markAsRead = async (id: number) => {
    try {
      // @ts-ignore
      const { fetchWithAuth } = await import('@/lib/api');
      await fetchWithAuth(`/notifications/${id}/read`, { method: 'PUT' });
      const updated = notifications.map(n => 
        n.id === id ? { ...n, read: true } : n
      );
      setNotifications(updated);
    } catch (err) {
      console.error(err);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.dispatchEvent(new Event('storage'));
    window.location.href = '/';
  };

  if (!mounted || !user) return null;

  // Derive page title from path
  const getPageTitle = () => {
    if (pathname.includes('/tickets/')) return 'Ticket Details';
    if (pathname.includes('/admin')) return 'Admin Panel';
    return 'Dashboard';
  };

  const getBreadcrumbs = () => {
    const paths = pathname.split('/').filter(p => p);
    return ['Home', ...paths].map((p, idx) => (
      <React.Fragment key={idx}>
        <span className="text-gray-400 capitalize">{p.replace('-', ' ')}</span>
        {idx < paths.length && <span className="text-gray-300">/</span>}
      </React.Fragment>
    ));
  };

  return (
    <header className="h-20 bg-white border-b border-gray-100 flex items-center justify-between px-8 sticky top-0 z-30">
      {/* Breadcrumbs & Title */}
      <div className="flex flex-col">
        <div className="flex items-center gap-1.5 text-[10px] font-bold text-text-muted uppercase tracking-wider mb-1">
          {getBreadcrumbs()}
        </div>
        <h1 className="text-lg font-black text-text-main tracking-tight">
          {getPageTitle()}
        </h1>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-4 relative">
        {/* Notification Bell */}
        <Tooltip text="View your notifications" position="bottom">
          <button 
            onClick={() => {
              setShowNotifications(!showNotifications);
              setShowProfile(false);
            }}
            className="w-10 h-10 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-center text-text-muted hover:text-primary hover:border-primary/35 transition-all duration-150 relative cursor-pointer"
          >
            <Bell className="w-5 h-5" />
            {hasUnread && <span className="absolute top-2 right-2 w-2.5 h-2.5 rounded-full bg-urgent-red border-2 border-white"></span>}
          </button>
        </Tooltip>

        {/* Notifications Dropdown */}
        {showNotifications && (
          <div className="absolute right-12 top-14 w-80 bg-white border border-gray-150 rounded-2xl p-4 shadow-xl z-50 animate-slide-up">
            <div className="flex justify-between items-center pb-2.5 border-b border-gray-100 mb-3">
              <span className="font-extrabold text-text-main text-xs uppercase tracking-wider">Recent Notifications</span>
              <button 
                onClick={markAllRead}
                className="text-[10px] font-bold text-primary hover:underline hover:text-primary-hover cursor-pointer"
              >
                Mark all read
              </button>
            </div>
            <div className="flex flex-col gap-3">
              {notifications.map(notif => (
                <div 
                  key={notif.id}
                  onClick={() => markAsRead(notif.id)}
                  className={`p-2.5 rounded-xl border transition-all flex flex-col gap-1 cursor-pointer ${
                    notif.read 
                      ? 'bg-transparent border-transparent text-gray-400 hover:border-gray-100' 
                      : 'bg-primary/5 hover:bg-primary/10 border-primary/20 hover:border-primary/40'
                  }`}
                >
                  <span className={`text-xs ${notif.read ? 'font-semibold text-text-muted' : 'font-bold text-text-main'}`}>
                    {notif.title}
                  </span>
                  <span className="text-[9px] text-text-muted">{notif.subtitle}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* User profile dropdown menu */}
        <div className="relative">
          <Tooltip text="View account options" position="bottom">
            <button 
              onClick={() => {
                setShowProfile(!showProfile);
                setShowNotifications(false);
              }}
              className="flex items-center gap-3 bg-gray-50 border border-gray-100 rounded-xl px-3 py-1.5 hover:border-primary/35 transition-all cursor-pointer"
            >
              <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary font-bold flex items-center justify-center text-sm">
                {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
              </div>
              <div className="hidden sm:block text-left">
                <span className="text-xs font-bold text-text-main block">{user.name}</span>
                <span className="text-[10px] text-text-muted block font-semibold">{user.role}</span>
              </div>
            </button>
          </Tooltip>

          {/* Profile Dropdown */}
          {showProfile && (
            <div className="absolute right-0 top-14 w-48 bg-white border border-gray-150 rounded-2xl p-3.5 shadow-xl z-50 animate-slide-up flex flex-col gap-2.5 text-xs text-left">
              <div className="pb-2 border-b border-gray-100">
                <span className="font-bold text-text-main block truncate">{user.name}</span>
                <span className="text-[10px] text-text-muted block truncate">{user.email}</span>
              </div>
              <button 
                onClick={handleLogout}
                className="w-full text-left font-bold text-urgent-red hover:bg-urgent-red/5 p-2 rounded-xl transition-all cursor-pointer"
              >
                Sign Out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}


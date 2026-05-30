"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { API_URL } from '@/lib/api';
import { Ticket, Lock, Mail, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [selectedRole, setSelectedRole] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleRoleSelect = (role: string) => {
    setSelectedRole(role);
    if (role === 'ADMIN') {
      setEmail('admin@example.com');
      setPassword('password123');
    } else if (role === 'AGENT') {
      setEmail('agent@example.com');
      setPassword('password123');
    } else if (role === 'USER') {
      setEmail('user@example.com');
      setPassword('password123');
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      if (!response.ok) {
        throw new Error('Invalid email or password');
      }

      const data = await response.json();
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data));
      
      // Notify navigation to update
      window.dispatchEvent(new Event('storage'));
      
      router.push('/dashboard');
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const LeapLogo = ({ className = "w-8 h-8" }: { className?: string }) => (
    <svg className={className} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="40" height="40" rx="10" fill="#4F46E5" />
      <path d="M12 15L20 11L28 15V25L20 29L12 25V15Z" fill="white" opacity="0.2" />
      <path d="M20 13V27M20 13C17 11 13 13 13 15V26C13 24 17 22 20 23M20 13C23 11 27 13 27 15V26C27 24 23 22 20 23" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );

  return (
    <div className="min-h-[calc(100vh-80px)] bg-bg-lavender flex items-center justify-center p-6 relative">
      {/* Back Button */}
      <Link href="/" className="absolute top-6 left-6 md:top-10 md:left-10 flex items-center gap-2 text-sm font-bold text-text-muted hover:text-primary transition-all cursor-pointer bg-white px-4 py-2 rounded-full shadow-sm border border-gray-100 hover:shadow-md hover:-translate-x-1 duration-200 z-10">
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Home</span>
      </Link>

      <div className="w-full max-w-[480px] bg-white rounded-3xl p-8 lg:p-10 shadow-2xl border border-gray-150/50 animate-slide-up relative z-20">
        {/* Logo and Header */}
        <div className="flex flex-col items-center text-center mb-8">
          <div className="mb-4">
            <LeapLogo className="w-12 h-12" />
          </div>
          <h1 className="text-2xl font-black text-text-main tracking-tight">Welcome Back</h1>
          <p className="text-sm text-text-muted mt-1">Sign in to manage your support queries</p>
        </div>

        {error && (
          <div className="bg-urgent-red/10 border border-urgent-red/20 text-urgent-red text-sm font-semibold rounded-2xl p-3 mb-6 text-center">
            {error}
          </div>
        )}

        {/* Role Quick Selector */}
        <div className="mb-6">
          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider mb-2.5 text-center">
            Quick Sign In Role
          </label>
          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={() => handleRoleSelect('USER')}
              className={`py-2 px-3 text-xs font-bold rounded-full transition-all border duration-150 cursor-pointer ${
                selectedRole === 'USER'
                  ? 'bg-primary border-primary text-white shadow-md shadow-primary/20'
                  : 'bg-white border-gray-200 text-text-muted hover:border-primary/45 hover:text-primary'
              }`}
            >
              User
            </button>
            <button
              type="button"
              onClick={() => handleRoleSelect('AGENT')}
              className={`py-2 px-3 text-xs font-bold rounded-full transition-all border duration-150 cursor-pointer ${
                selectedRole === 'AGENT'
                  ? 'bg-primary border-primary text-white shadow-md shadow-primary/20'
                  : 'bg-white border-gray-200 text-text-muted hover:border-primary/45 hover:text-primary'
              }`}
            >
              Agent
            </button>
            <button
              type="button"
              onClick={() => handleRoleSelect('ADMIN')}
              className={`py-2 px-3 text-xs font-bold rounded-full transition-all border duration-150 cursor-pointer ${
                selectedRole === 'ADMIN'
                  ? 'bg-primary border-primary text-white shadow-md shadow-primary/20'
                  : 'bg-white border-gray-200 text-text-muted hover:border-primary/45 hover:text-primary'
              }`}
            >
              Admin
            </button>
          </div>
        </div>

        <form onSubmit={handleLogin} className="flex flex-col gap-5">
          {/* Email input */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-text-muted uppercase tracking-wider">Email Address</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
                <Mail className="w-5 h-5" />
              </span>
              <input
                type="email"
                placeholder="name@example.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setSelectedRole('');
                }}
                className="w-full pl-10 pr-4 py-3 bg-[#f9fafb] border border-gray-200 rounded-xl text-text-main text-sm outline-none focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-150"
                required
              />
            </div>
          </div>

          {/* Password input */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-text-muted uppercase tracking-wider">Password</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
                <Lock className="w-5 h-5" />
              </span>
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setSelectedRole('');
                }}
                className="w-full pl-10 pr-4 py-3 bg-[#f9fafb] border border-gray-200 rounded-xl text-text-main text-sm outline-none focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-150"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-primary hover:bg-primary-hover text-white font-bold py-3.5 px-6 rounded-full transition-all shadow-lg shadow-primary/20 hover:scale-[1.01] active:scale-[0.99] duration-150 disabled:opacity-50 disabled:cursor-not-allowed mt-2 cursor-pointer"
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>
      </div>
    </div>
  );
}

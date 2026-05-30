"use client";
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { fetchWithAuth } from '@/lib/api';
import { UserPlus, Trash2, Search, BarChart3, Users, PieChart as PieIcon, Ticket } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, PieChart, Pie } from 'recharts';

export default function MembersDirectory() {
  const [users, setUsers] = useState<any[]>([]);
  const [tickets, setTickets] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentUser, setCurrentUser] = useState<any>(null);
  const router = useRouter();

  // Create user form state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('USER');
  const [formLoading, setFormLoading] = useState(false);

  // Search filter state
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (!userData) {
      router.push('/login');
      return;
    }
    const user = JSON.parse(userData);
    if (user.role !== 'ADMIN' && user.role !== 'SUPPORT_AGENT') {
      router.push('/dashboard');
      return;
    }
    setCurrentUser(user);
    loadData();
  }, [router]);

  const loadData = async () => {
    try {
      setLoading(true);
      const [usersData, ticketsData] = await Promise.all([
        fetchWithAuth('/users'),
        fetchWithAuth('/tickets')
      ]);
      setUsers(usersData);
      setTickets(ticketsData);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleRoleChange = async (userId: number, newRole: string) => {
    try {
      await fetchWithAuth(`/users/${userId}/role?role=${newRole}`, { method: 'PUT' });
      loadData();
    } catch (err) {
      alert('Failed to update user role');
    }
  };

  const handleCreateUser = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormLoading(true);
    try {
      await fetchWithAuth('/users', {
        method: 'POST',
        body: JSON.stringify({ name, email, password, role }),
      });
      alert('User created successfully!');
      setIsModalOpen(false);
      setName('');
      setEmail('');
      setPassword('');
      setRole('USER');
      loadData();
    } catch (err: any) {
      alert(err.message || 'Failed to create user');
    } finally {
      setFormLoading(false);
    }
  };

  const handleDeleteUser = async (userId: number, userName: string) => {
    if (!confirm(`Are you sure you want to remove user "${userName}"?`)) return;
    try {
      await fetchWithAuth(`/users/${userId}`, { method: 'DELETE' });
      loadData();
      alert('User removed successfully!');
    } catch (err) {
      alert('Failed to delete user');
    }
  };

  if (loading) return <div className="flex items-center justify-center min-h-[60vh] text-text-muted font-bold text-sm">Loading admin metrics...</div>;

  // Filtered users list
  const filteredUsers = users.filter(u => 
    u.id.toString().includes(searchQuery) ||
    u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    u.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    u.role.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getInitials = (name: string) => name ? name.substring(0, 2).toUpperCase() : 'U';
  
  const getJobTitle = (role: string) => {
    if (role === 'ADMIN') return 'System Administrator';
    if (role === 'SUPPORT_AGENT') return 'Support Specialist';
    return 'Regular User';
  };
  
  const getRoleBadgeColor = (role: string) => {
    if (role === 'ADMIN') return 'bg-purple-100 text-purple-700 border-purple-200';
    if (role === 'SUPPORT_AGENT') return 'bg-blue-100 text-blue-700 border-blue-200';
    return 'bg-gray-100 text-gray-700 border-gray-200';
  };

  return (
    <div className="flex flex-col gap-8 max-w-6xl mx-auto">


      {/* User Management Section */}
      {/* Title Header */}
      <div>
        <h2 className="text-2xl font-black text-text-main">
          Team <span className="brand-heading-italic">Directory</span>
        </h2>
        <p className="text-sm text-text-muted mt-1">Browse and manage members of your team.</p>
      </div>

      {/* User Management Section */}
      <div className="flex flex-col gap-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <h3 className="text-lg font-black text-text-main flex items-center gap-2">
            <Users className="w-5 h-5 text-primary" />
            <span>Members ({filteredUsers.length})</span>
          </h3>
          {currentUser?.role === 'ADMIN' && (
            <button
              onClick={() => setIsModalOpen(true)}
              className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-hover text-white font-bold py-2.5 px-5 rounded-full text-xs transition-all shadow-md shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
            >
              <UserPlus className="w-4 h-4" />
              <span>Add Member</span>
            </button>
          )}
        </div>

        {/* Search & filters bar */}
        <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm">
          <div className="relative">
            <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-text-muted">
              <Search className="w-5 h-5" />
            </span>
            <input
              type="text"
              placeholder="Search user catalog by ID, name, email, role..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-2.5 bg-[#f9fafb] border border-gray-200 rounded-full text-text-main text-xs outline-none focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
            />
          </div>
        </div>

        {/* Rich Users Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredUsers.map((u) => (
            <div key={u.id} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200 flex flex-col gap-4 relative overflow-hidden group">
              {/* Colored top bar based on role */}
              <div className={`absolute top-0 left-0 right-0 h-1 ${
                u.role === 'ADMIN' ? 'bg-purple-500' :
                u.role === 'SUPPORT_AGENT' ? 'bg-blue-500' :
                'bg-gray-300'
              }`}></div>

              <div className="flex items-start gap-4">
                {/* Avatar */}
                <div className={`w-12 h-12 rounded-full flex items-center justify-center text-lg font-black shrink-0 ${
                  u.role === 'ADMIN' ? 'bg-purple-100 text-purple-700' :
                  u.role === 'SUPPORT_AGENT' ? 'bg-blue-100 text-blue-700' :
                  'bg-gray-100 text-gray-700'
                }`}>
                  {getInitials(u.name)}
                </div>
                
                {/* Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start gap-2">
                    <h4 className="font-extrabold text-text-main truncate text-sm">{u.name}</h4>
                    <span className={`px-2 py-0.5 rounded text-[9px] font-extrabold uppercase tracking-wider border ${getRoleBadgeColor(u.role)}`}>
                      {u.role.replace('_', ' ')}
                    </span>
                  </div>
                  <p className="text-xs text-text-muted truncate mt-0.5">{u.email}</p>
                  
                  <div className="mt-3 flex flex-col gap-1.5">
                    <div className="flex items-center gap-2 text-xs text-text-muted">
                      <span className="w-16 font-semibold">Title:</span>
                      <span className="text-text-main">{getJobTitle(u.role)}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-text-muted">
                      <span className="w-16 font-semibold">User ID:</span>
                      <span className="text-text-main">#{u.id}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons (Admin Only visible on hover/focus) */}
              {currentUser?.role === 'ADMIN' && (
                <div className="mt-2 pt-4 border-t border-gray-50 flex items-center justify-between">
                  <select
                    value={u.role}
                    onChange={(e) => handleRoleChange(u.id, e.target.value)}
                    className="bg-[#f9fafb] border border-gray-200 rounded-full px-3 py-1.5 text-[10px] font-bold text-text-muted outline-none focus:bg-white focus:border-primary transition-all cursor-pointer"
                  >
                    <option value="USER">User Role</option>
                    <option value="SUPPORT_AGENT">Agent Role</option>
                    <option value="ADMIN">Admin Role</option>
                  </select>
                  
                  <button
                    onClick={() => handleDeleteUser(u.id, u.name)}
                    className="text-[10px] font-extrabold text-urgent-red hover:bg-urgent-red/10 px-3 py-1.5 rounded-full transition-colors"
                  >
                    Remove
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Create User Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-6 z-50">
          <div className="w-full max-w-[460px] bg-white rounded-3xl p-8 shadow-2xl border border-gray-100 animate-slide-up">
            <h2 className="text-lg font-black text-text-main mb-6">Create Account</h2>
            <form onSubmit={handleCreateUser} className="flex flex-col gap-4">
              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-bold text-text-muted uppercase tracking-wider">Full Name</label>
                <input
                  type="text"
                  placeholder="John Doe"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="w-full px-5 py-2.5 bg-[#f9fafb] border border-gray-200 rounded-full text-xs text-text-main outline-none focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-bold text-text-muted uppercase tracking-wider">Email Address</label>
                <input
                  type="email"
                  placeholder="john@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full px-5 py-2.5 bg-[#f9fafb] border border-gray-200 rounded-full text-xs text-text-main outline-none focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-bold text-text-muted uppercase tracking-wider">Password</label>
                <input
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full px-5 py-2.5 bg-[#f9fafb] border border-gray-200 rounded-full text-xs text-text-main outline-none focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-bold text-text-muted uppercase tracking-wider">Role</label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full bg-[#f9fafb] border border-gray-200 rounded-full px-5 py-2.5 text-xs font-bold text-text-muted outline-none focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all cursor-pointer"
                >
                  <option value="USER">Regular User</option>
                  <option value="SUPPORT_AGENT">Support Agent</option>
                  <option value="ADMIN">Administrator</option>
                </select>
              </div>

              <div className="flex justify-end gap-3 mt-6 border-t border-gray-50 pt-4">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="bg-gray-100 hover:bg-gray-200 text-text-main text-xs font-bold py-2.5 px-5 rounded-full transition-all cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={formLoading}
                  className="bg-primary hover:bg-primary-hover text-white text-xs font-bold py-2.5 px-6 rounded-full transition-all shadow-md shadow-primary/20 cursor-pointer"
                >
                  {formLoading ? 'Creating...' : 'Save Account'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

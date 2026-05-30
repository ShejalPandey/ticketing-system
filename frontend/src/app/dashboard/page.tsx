"use client";
import React, { useEffect, useState } from 'react';
import { fetchWithAuth } from '@/lib/api';
import CreateTicketModal from '@/components/CreateTicketModal';
import Tooltip from '@/components/Tooltip';
import Link from 'next/link';
import { Plus, Ticket, Inbox, RefreshCw, CheckCircle, UserCheck, AlertCircle, BarChart3, PieChart as PieIcon, ArrowRight } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip as RechartsTooltip, ResponsiveContainer, Cell, PieChart, Pie } from 'recharts';

export default function AnalyticsDashboard() {
  const [tickets, setTickets] = useState<any[]>([]);
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [dashboardFilter, setDashboardFilter] = useState<string | null>(null);

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    }
    loadTickets();
  }, []);

  const loadTickets = async () => {
    try {
      setLoading(true);
      const data = await fetchWithAuth('/tickets');
      setTickets(data);
    } catch (err) {
      console.error('Failed to load tickets', err);
    } finally {
      setLoading(false);
    }
  };

  const isAgentOrAdmin = user?.role === 'ADMIN' || user?.role === 'SUPPORT_AGENT';

  // Base stats
  const totalCount = tickets.length;
  const openCount = tickets.filter(t => t.status === 'OPEN').length;
  const progressCount = tickets.filter(t => t.status === 'IN_PROGRESS').length;
  const resolvedCount = tickets.filter(t => t.status === 'RESOLVED' || t.status === 'CLOSED').length;

  // Agent Specific Stats
  const myQueueCount = tickets.filter(t => t.assignedTo === user?.name && t.status !== 'RESOLVED' && t.status !== 'CLOSED').length;
  const unassignedCount = tickets.filter(t => !t.assignedTo && t.status !== 'RESOLVED' && t.status !== 'CLOSED').length;
  const urgentCount = tickets.filter(t => (t.priority === 'URGENT' || t.priority === 'HIGH') && t.status !== 'RESOLVED' && t.status !== 'CLOSED').length;
  const myResolvedCount = tickets.filter(t => t.assignedTo === user?.name && (t.status === 'RESOLVED' || t.status === 'CLOSED')).length;

  const getFilteredDashboardTickets = () => {
    if (!dashboardFilter) return [];
    if (dashboardFilter === 'all') return tickets;
    if (dashboardFilter === 'open') return tickets.filter(t => t.status === 'OPEN');
    if (dashboardFilter === 'unassigned') return tickets.filter(t => !t.assignedTo && t.status !== 'RESOLVED' && t.status !== 'CLOSED');
    if (dashboardFilter === 'urgent') return tickets.filter(t => (t.priority === 'URGENT' || t.priority === 'HIGH') && t.status !== 'RESOLVED' && t.status !== 'CLOSED');
    if (dashboardFilter === 'resolved') return tickets.filter(t => t.status === 'RESOLVED' || t.status === 'CLOSED');
    if (dashboardFilter === 'my_queue') return tickets.filter(t => t.assignedTo === user?.name && t.status !== 'RESOLVED' && t.status !== 'CLOSED');
    if (dashboardFilter === 'my_resolved') return tickets.filter(t => t.assignedTo === user?.name && (t.status === 'RESOLVED' || t.status === 'CLOSED'));
    return [];
  };
  const filteredDashboardTickets = getFilteredDashboardTickets();


  // Chart data calculations
  const statusData = [
    { name: 'Open', value: tickets.filter(t => t.status === 'OPEN').length, color: '#4F46E5' },
    { name: 'In Progress', value: tickets.filter(t => t.status === 'IN_PROGRESS').length, color: '#FF8C00' },
    { name: 'Resolved', value: tickets.filter(t => t.status === 'RESOLVED').length, color: '#45A089' },
    { name: 'Closed', value: tickets.filter(t => t.status === 'CLOSED').length, color: '#52526B' },
  ];

  const priorityData = [
    { name: 'Low', value: tickets.filter(t => t.priority === 'LOW').length, color: '#45A089' },
    { name: 'Medium', value: tickets.filter(t => t.priority === 'MEDIUM').length, color: '#FF8C00' },
    { name: 'High', value: tickets.filter(t => t.priority === 'HIGH').length, color: '#4F46E5' },
    { name: 'Urgent', value: tickets.filter(t => t.priority === 'URGENT').length, color: '#EF4444' },
  ];

  // Workload data (Tickets per agent)
  const agentWorkload = tickets.reduce((acc: any, t) => {
    if (t.assignedTo) {
      if (!acc[t.assignedTo]) acc[t.assignedTo] = 0;
      if (t.status !== 'RESOLVED' && t.status !== 'CLOSED') {
        acc[t.assignedTo]++;
      }
    }
    return acc;
  }, {});

  const workloadData = Object.keys(agentWorkload).map(agent => ({
    name: agent,
    Tickets: agentWorkload[agent],
    color: '#4F46E5'
  }));

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'URGENT': return 'border-urgent-red text-urgent-red bg-urgent-red/10';
      case 'HIGH': return 'border-primary text-primary bg-primary/10';
      case 'MEDIUM': return 'border-warning-gold text-warning-gold bg-warning-gold/10';
      default: return 'border-success-teal text-success-teal bg-success-teal/10';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'OPEN': return 'bg-primary/10 text-primary';
      case 'IN_PROGRESS': return 'bg-warning-gold/10 text-warning-gold';
      case 'RESOLVED': return 'bg-success-teal/10 text-success-teal';
      default: return 'bg-gray-100 text-text-muted';
    }
  };

  if (loading) return <div className="flex items-center justify-center min-h-[60vh] text-text-muted font-bold text-sm">Loading analytics...</div>;

  return (
    <div className="flex flex-col gap-8">
      {/* Welcome & Title Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-text-main">
            Welcome back, <span className="brand-heading-italic">{user?.name || 'User'}</span>!
          </h2>
          <p className="text-sm text-text-muted mt-1">Here is your {user?.role === 'ADMIN' ? 'system-wide analytics overview' : 'support workspace overview'}.</p>
        </div>
        <Tooltip text="Create a new support request" position="bottom">
          <button
            onClick={() => setIsModalOpen(true)}
            className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-hover text-white font-bold py-3 px-6 rounded-full transition-all shadow-md shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
          >
            <Plus className="w-5 h-5" />
            <span>Raise New Ticket</span>
          </button>
        </Tooltip>
      </div>

      {/* Stats Grid */}
      <div className={`grid grid-cols-1 sm:grid-cols-2 ${user?.role === 'ADMIN' ? 'lg:grid-cols-5' : 'lg:grid-cols-4'} gap-6`}>
        {user?.role === 'ADMIN' ? (
          <>
            <Tooltip text="All tickets in the system">
              <button onClick={() => setDashboardFilter(dashboardFilter === 'all' ? null : 'all')} className={`bg-white rounded-2xl p-6 border-l-4 border-gray-600 shadow-sm flex items-center gap-4 hover:shadow-md hover:scale-[1.02] transition-all cursor-pointer text-left ${dashboardFilter === 'all' ? 'ring-2 ring-gray-600' : ''}`}>
                <div className="w-12 h-12 rounded-xl bg-gray-100 text-gray-600 flex items-center justify-center shrink-0">
                  <Ticket className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs font-bold text-text-muted uppercase tracking-wider block">All Tickets</span>
                  <span className="text-2xl font-extrabold text-text-main mt-0.5 block">{totalCount}</span>
                </div>
              </button>
            </Tooltip>
            <Tooltip text="All open tickets in the system">
              <button onClick={() => setDashboardFilter(dashboardFilter === 'open' ? null : 'open')} className={`bg-white rounded-2xl p-6 border-l-4 border-primary shadow-sm flex items-center gap-4 hover:shadow-md hover:scale-[1.02] transition-all cursor-pointer text-left ${dashboardFilter === 'open' ? 'ring-2 ring-primary' : ''}`}>
                <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                  <Inbox className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs font-bold text-text-muted uppercase tracking-wider block">Open Tickets</span>
                  <span className="text-2xl font-extrabold text-text-main mt-0.5 block">{openCount}</span>
                </div>
              </button>
            </Tooltip>
            <Tooltip text="Tickets waiting to be picked up by an agent">
              <button onClick={() => setDashboardFilter(dashboardFilter === 'unassigned' ? null : 'unassigned')} className={`bg-white rounded-2xl p-6 border-l-4 border-warning-gold shadow-sm flex items-center gap-4 hover:shadow-md hover:scale-[1.02] transition-all cursor-pointer text-left ${dashboardFilter === 'unassigned' ? 'ring-2 ring-warning-gold' : ''}`}>
                <div className="w-12 h-12 rounded-xl bg-warning-gold/10 text-warning-gold flex items-center justify-center shrink-0">
                  <UserCheck className="w-6 h-6 opacity-50" />
                </div>
                <div>
                  <span className="text-xs font-bold text-text-muted uppercase tracking-wider block">Unassigned</span>
                  <span className="text-2xl font-extrabold text-text-main mt-0.5 block">{unassignedCount}</span>
                </div>
              </button>
            </Tooltip>
            <Tooltip text="Includes both High & Urgent priority tickets">
              <button onClick={() => setDashboardFilter(dashboardFilter === 'urgent' ? null : 'urgent')} className={`bg-white rounded-2xl p-6 border-l-4 border-urgent-red shadow-sm flex items-center gap-4 hover:shadow-md hover:scale-[1.02] transition-all cursor-pointer text-left ${dashboardFilter === 'urgent' ? 'ring-2 ring-urgent-red' : ''}`}>
                <div className="w-12 h-12 rounded-xl bg-urgent-red/10 text-urgent-red flex items-center justify-center shrink-0">
                  <AlertCircle className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs font-bold text-text-muted uppercase tracking-wider block">Urgent (SLA)</span>
                  <span className="text-2xl font-extrabold text-text-main mt-0.5 block">{urgentCount}</span>
                </div>
              </button>
            </Tooltip>
            <Tooltip text="Tickets that have been resolved or closed globally">
              <button onClick={() => setDashboardFilter(dashboardFilter === 'resolved' ? null : 'resolved')} className={`bg-white rounded-2xl p-6 border-l-4 border-success-teal shadow-sm flex items-center gap-4 hover:shadow-md hover:scale-[1.02] transition-all cursor-pointer text-left ${dashboardFilter === 'resolved' ? 'ring-2 ring-success-teal' : ''}`}>
                <div className="w-12 h-12 rounded-xl bg-success-teal/10 text-success-teal flex items-center justify-center shrink-0">
                  <CheckCircle className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs font-bold text-text-muted uppercase tracking-wider block">Resolved Tickets</span>
                  <span className="text-2xl font-extrabold text-text-main mt-0.5 block">{resolvedCount}</span>
                </div>
              </button>
            </Tooltip>
          </>
        ) : user?.role === 'SUPPORT_AGENT' ? (
          <>
            <Tooltip text="Tickets assigned to you that are still open">
              <button onClick={() => setDashboardFilter(dashboardFilter === 'my_queue' ? null : 'my_queue')} className={`bg-white rounded-2xl p-6 border-l-4 border-primary shadow-sm flex items-center gap-4 hover:shadow-md hover:scale-[1.02] transition-all cursor-pointer text-left ${dashboardFilter === 'my_queue' ? 'ring-2 ring-primary' : ''}`}>
                <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                  <UserCheck className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs font-bold text-text-muted uppercase tracking-wider block">My Queue</span>
                  <span className="text-2xl font-extrabold text-text-main mt-0.5 block">{myQueueCount}</span>
                </div>
              </button>
            </Tooltip>
            <Tooltip text="New tickets waiting to be picked up by an agent">
              <button onClick={() => setDashboardFilter(dashboardFilter === 'unassigned' ? null : 'unassigned')} className={`bg-white rounded-2xl p-6 border-l-4 border-warning-gold shadow-sm flex items-center gap-4 hover:shadow-md hover:scale-[1.02] transition-all cursor-pointer text-left ${dashboardFilter === 'unassigned' ? 'ring-2 ring-warning-gold' : ''}`}>
                <div className="w-12 h-12 rounded-xl bg-warning-gold/10 text-warning-gold flex items-center justify-center shrink-0">
                  <Inbox className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs font-bold text-text-muted uppercase tracking-wider block">Unassigned</span>
                  <span className="text-2xl font-extrabold text-text-main mt-0.5 block">{unassignedCount}</span>
                </div>
              </button>
            </Tooltip>
            <Tooltip text="Includes both High & Urgent priority tickets">
              <button onClick={() => setDashboardFilter(dashboardFilter === 'urgent' ? null : 'urgent')} className={`bg-white rounded-2xl p-6 border-l-4 border-urgent-red shadow-sm flex items-center gap-4 hover:shadow-md hover:scale-[1.02] transition-all cursor-pointer text-left ${dashboardFilter === 'urgent' ? 'ring-2 ring-urgent-red' : ''}`}>
                <div className="w-12 h-12 rounded-xl bg-urgent-red/10 text-urgent-red flex items-center justify-center shrink-0">
                  <AlertCircle className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs font-bold text-text-muted uppercase tracking-wider block">Urgent (SLA)</span>
                  <span className="text-2xl font-extrabold text-text-main mt-0.5 block">{urgentCount}</span>
                </div>
              </button>
            </Tooltip>
            <Tooltip text="Tickets you resolved or closed successfully">
              <button onClick={() => setDashboardFilter(dashboardFilter === 'my_resolved' ? null : 'my_resolved')} className={`bg-white rounded-2xl p-6 border-l-4 border-success-teal shadow-sm flex items-center gap-4 hover:shadow-md hover:scale-[1.02] transition-all cursor-pointer text-left ${dashboardFilter === 'my_resolved' ? 'ring-2 ring-success-teal' : ''}`}>
                <div className="w-12 h-12 rounded-xl bg-success-teal/10 text-success-teal flex items-center justify-center shrink-0">
                  <CheckCircle className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs font-bold text-text-muted uppercase tracking-wider block">My Resolved</span>
                  <span className="text-2xl font-extrabold text-text-main mt-0.5 block">{myResolvedCount}</span>
                </div>
              </button>
            </Tooltip>
          </>

        ) : (
          <>
            {/* Total Tickets */}
            <Tooltip text="Your total submitted tickets">
              <div className="bg-white rounded-2xl p-6 border-l-4 border-primary shadow-sm flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                  <Ticket className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs font-bold text-text-muted uppercase tracking-wider block">Total Tickets</span>
                  <span className="text-2xl font-extrabold text-text-main mt-0.5 block">{totalCount}</span>
                </div>
              </div>
            </Tooltip>

            {/* Open Tickets */}
            <Tooltip text="Tickets awaiting attention from support">
              <div className="bg-white rounded-2xl p-6 border-l-4 border-blue-500 shadow-sm flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-500 flex items-center justify-center">
                  <Inbox className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs font-bold text-text-muted uppercase tracking-wider block">Open Tickets</span>
                  <span className="text-2xl font-extrabold text-text-main mt-0.5 block">{openCount}</span>
                </div>
              </div>
            </Tooltip>

            {/* In Progress */}
            <Tooltip text="Tickets currently being worked on">
              <div className="bg-white rounded-2xl p-6 border-l-4 border-warning-gold shadow-sm flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-warning-gold/10 text-warning-gold flex items-center justify-center">
                  <RefreshCw className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs font-bold text-text-muted uppercase tracking-wider block">In Progress</span>
                  <span className="text-2xl font-extrabold text-text-main mt-0.5 block">{progressCount}</span>
                </div>
              </div>
            </Tooltip>

            {/* Resolved/Closed */}
            <Tooltip text="Tickets that have been resolved or closed">
              <div className="bg-white rounded-2xl p-6 border-l-4 border-success-teal shadow-sm flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-success-teal/10 text-success-teal flex items-center justify-center">
                  <CheckCircle className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs font-bold text-text-muted uppercase tracking-wider block">Resolved/Closed</span>
                  <span className="text-2xl font-extrabold text-text-main mt-0.5 block">{resolvedCount}</span>
                </div>
              </div>
            </Tooltip>
          </>
        )}
      </div>

      {/* Inline Ticket Viewer for Dashboard */}
      {isAgentOrAdmin && dashboardFilter && (
        <div className="mt-2 bg-white rounded-2xl shadow-sm border border-gray-100 p-6 animate-in slide-in-from-top-4 duration-500">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-black text-text-main flex items-center gap-2">
              <Ticket className="w-5 h-5 text-primary" />
              Filtered Tickets
            </h3>
            <button onClick={() => setDashboardFilter(null)} className="text-sm font-bold text-text-muted hover:text-text-main">
              Close View
            </button>
          </div>
          
          {filteredDashboardTickets.length === 0 ? (
            <div className="py-12 text-center">
              <p className="text-text-muted font-bold">No tickets match this filter.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-gray-50/70 border-b border-gray-100">
                    <th className="px-6 py-4 text-left text-xs font-bold text-text-muted uppercase tracking-wider">ID</th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-text-muted uppercase tracking-wider">Subject</th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-text-muted uppercase tracking-wider">Priority</th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-text-muted uppercase tracking-wider">Status</th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-text-muted uppercase tracking-wider">Date</th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-text-muted uppercase tracking-wider"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {filteredDashboardTickets.map((ticket) => (
                    <tr key={ticket.id} className="hover:bg-primary/[0.03] transition-colors group">
                      <td className="px-6 py-4 text-sm font-bold text-text-muted whitespace-nowrap">#{ticket.id}</td>
                      <td className="px-6 py-4 text-sm font-bold text-text-main max-w-xs truncate">{ticket.subject}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${getPriorityColor(ticket.priority)}`}>
                          {ticket.priority}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${getStatusColor(ticket.status)}`}>
                          {ticket.status.replace('_', ' ')}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-text-muted whitespace-nowrap">
                        {ticket.createdAt ? new Date(ticket.createdAt).toLocaleDateString() : 'N/A'}
                      </td>
                      <td className="px-6 py-4 text-right whitespace-nowrap">
                        <Link href={`/dashboard/tickets/${ticket.id}`} className="inline-flex items-center gap-1 text-xs font-extrabold text-primary group-hover:translate-x-1 duration-150">
                          <span>Details</span>
                          <ArrowRight className="w-4 h-4" />
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* Admin Visual Analytics / Charts Grid */}
      {user?.role === 'ADMIN' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-4">
          {/* Chart 1: Status Distribution */}
          <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
            <h3 className="text-sm font-bold text-text-muted uppercase tracking-wider mb-6 flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-primary" />
              <span>Tickets by Status</span>
            </h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={statusData}>
                  <XAxis dataKey="name" stroke="#636E72" fontSize={11} tickLine={false} />
                  <YAxis stroke="#636E72" fontSize={11} tickLine={false} />
                  <RechartsTooltip cursor={{ fill: 'rgba(91,79,207,0.04)' }} />
                  <Bar dataKey="value" radius={[8, 8, 0, 0]}>
                    {statusData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Chart 2: Priority Distribution */}
          <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
            <h3 className="text-sm font-bold text-text-muted uppercase tracking-wider mb-6 flex items-center gap-2">
              <PieIcon className="w-5 h-5 text-primary" />
              <span>Tickets by Priority</span>
            </h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={priorityData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {priorityData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <RechartsTooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex justify-center gap-4 mt-2 flex-wrap">
              {priorityData.map((item, idx) => (
                <div key={idx} className="flex items-center gap-1.5 text-xs font-semibold text-text-muted">
                  <span className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></span>
                  <span>{item.name}</span>
                </div>
              ))}
            </div>
          </div>
          
          {/* Chart 3: Active Workload per Agent */}
          <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
            <h3 className="text-sm font-bold text-text-muted uppercase tracking-wider mb-6 flex items-center gap-2">
              <UserCheck className="w-5 h-5 text-primary" />
              <span>Active Workload (Per Agent)</span>
            </h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={workloadData} layout="vertical" margin={{ top: 0, right: 0, left: 30, bottom: 0 }}>
                  <XAxis type="number" stroke="#636E72" fontSize={11} tickLine={false} />
                  <YAxis type="category" dataKey="name" stroke="#636E72" fontSize={11} tickLine={false} width={80} />
                  <RechartsTooltip cursor={{ fill: 'rgba(91,79,207,0.04)' }} />
                  <Bar dataKey="Tickets" radius={[0, 8, 8, 0]}>
                    {workloadData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}


      {/* User Tickets Table */}
      {user?.role === 'USER' && (
        <div className="mt-8">

          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-black text-text-main">My Recent Tickets</h3>
          </div>
          
          {tickets.length === 0 ? (
            <div className="bg-white rounded-2xl p-16 border border-gray-100 shadow-sm text-center flex flex-col items-center">
              <Ticket className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <h3 className="font-extrabold text-lg text-text-main">No tickets found</h3>
              <p className="text-sm text-text-muted mt-1 max-w-md mx-auto">
                You haven't submitted any support requests yet.
              </p>
            </div>
          ) : (
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="bg-gray-50/70 border-b border-gray-100">
                      <th className="px-6 py-4 text-left text-xs font-bold text-text-muted uppercase tracking-wider">ID</th>
                      <th className="px-6 py-4 text-left text-xs font-bold text-text-muted uppercase tracking-wider">Subject</th>
                      <th className="px-6 py-4 text-left text-xs font-bold text-text-muted uppercase tracking-wider font-semibold">Priority</th>
                      <th className="px-6 py-4 text-left text-xs font-bold text-text-muted uppercase tracking-wider font-semibold">Status</th>
                      <th className="px-6 py-4 text-left text-xs font-bold text-text-muted uppercase tracking-wider">Date</th>
                      <th className="px-6 py-4 text-left text-xs font-bold text-text-muted uppercase tracking-wider"></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {tickets.map((ticket) => (
                      <tr key={ticket.id} className="hover:bg-primary/[0.03] transition-colors group">
                        <td className="px-6 py-4 text-sm font-bold text-text-muted whitespace-nowrap">#{ticket.id}</td>
                        <td className="px-6 py-4 text-sm font-bold text-text-main max-w-xs truncate">{ticket.subject}</td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${getPriorityColor(ticket.priority)}`}>
                            <span className="w-1.5 h-1.5 rounded-full bg-current"></span>
                            {ticket.priority}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`inline-flex px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${getStatusColor(ticket.status)}`}>
                            {ticket.status.replace('_', ' ')}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm text-text-muted whitespace-nowrap">
                          {ticket.createdAt ? new Date(ticket.createdAt).toLocaleDateString() : 'N/A'}
                        </td>
                        <td className="px-6 py-4 text-right whitespace-nowrap">
                          <Link href={`/dashboard/tickets/${ticket.id}`} className="inline-flex items-center gap-1 text-xs font-extrabold text-primary group-hover:translate-x-1 duration-150">
                            <span>Details</span>
                            <ArrowRight className="w-4 h-4" />
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}

      {isModalOpen && (
        <CreateTicketModal
          onClose={() => setIsModalOpen(false)}
          onTicketCreated={loadTickets}
        />
      )}
    </div>
  );
}

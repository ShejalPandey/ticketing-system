"use client";
import React, { useEffect, useState } from 'react';
import { fetchWithAuth } from '@/lib/api';
import CreateTicketModal from '@/components/CreateTicketModal';
import Tooltip from '@/components/Tooltip';
import Link from 'next/link';
import { Search, Plus, Ticket, Inbox, RefreshCw, CheckCircle, ArrowRight, UserCheck, Zap, AlertCircle } from 'lucide-react';

export default function AllTicketsPage() {
  const [tickets, setTickets] = useState<any[]>([]);
  const [usersList, setUsersList] = useState<any[]>([]);
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Filter States
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('ALL');
  const [selectedPriority, setSelectedPriority] = useState('ALL');
  const [selectedAssignee, setSelectedAssignee] = useState('ALL');

  useEffect(() => {
    const userData = localStorage.getItem('user');
    let parsedUser = null;
    if (userData) {
      parsedUser = JSON.parse(userData);
      setUser(parsedUser);
    }

    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const filter = params.get('filter');
      
      if (filter === 'my_queue' && parsedUser) {
        setSelectedAssignee(parsedUser.name);
        setSelectedStatus('UNRESOLVED');
      } else if (filter === 'unassigned') {
        setSelectedAssignee('UNASSIGNED');
        setSelectedStatus('UNRESOLVED');
      } else if (filter === 'urgent') {
        setSelectedPriority('URGENT_SLA');
      } else if (filter === 'my_resolved' && parsedUser) {
        setSelectedAssignee(parsedUser.name);
        setSelectedStatus('RESOLVED_OR_CLOSED');
      }
    }

    loadTickets();
  }, []);

  useEffect(() => {
    if (user && (user.role === 'ADMIN' || user.role === 'SUPPORT_AGENT')) {
      loadUsers();
    }
  }, [user]);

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

  const loadUsers = async () => {
    try {
      const data = await fetchWithAuth('/users');
      setUsersList(data);
    } catch (err) {
      console.error('Failed to load users list', err);
    }
  };

  const handleClearFilters = () => {
    setSearchQuery('');
    setSelectedStatus('ALL');
    setSelectedPriority('ALL');
    setSelectedAssignee('ALL');
  };

  // Stats calculation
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

  const handleClaimTicket = async (e: React.MouseEvent, ticketId: number) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await fetchWithAuth(`/tickets/${ticketId}/assign?agentId=${user.id}`, { method: 'PUT' });
      loadTickets(); // reload list
    } catch (err) {
      alert('Failed to claim ticket. Only Agents or Admins can claim tickets.');
    }
  };

  // Filter logic
  const globalSearchResults = searchQuery
    ? tickets.filter(t => 
        t.id.toString().includes(searchQuery) ||
        t.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (t.createdBy && t.createdBy.toLowerCase().includes(searchQuery.toLowerCase())) ||
        (t.assignedTo && t.assignedTo.toLowerCase().includes(searchQuery.toLowerCase()))
      )
    : [];

  const filteredTickets = tickets.filter(t => {
    const matchesSearch =
      t.id.toString().includes(searchQuery) ||
      t.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (t.createdBy && t.createdBy.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (t.assignedTo && t.assignedTo.toLowerCase().includes(searchQuery.toLowerCase()));

    let matchesStatus = true;
    if (selectedStatus === 'UNRESOLVED') {
      matchesStatus = t.status !== 'RESOLVED' && t.status !== 'CLOSED';
    } else if (selectedStatus === 'RESOLVED_OR_CLOSED') {
      matchesStatus = t.status === 'RESOLVED' || t.status === 'CLOSED';
    } else if (selectedStatus !== 'ALL') {
      matchesStatus = t.status === selectedStatus;
    }
    let matchesPriority = true;
    if (selectedPriority === 'URGENT_SLA') {
      matchesPriority = (t.priority === 'URGENT' || t.priority === 'HIGH') && t.status !== 'RESOLVED' && t.status !== 'CLOSED';
    } else if (selectedPriority !== 'ALL') {
      matchesPriority = t.priority === selectedPriority;
    }
    
    let matchesAssignee = true;
    if (selectedAssignee !== 'ALL') {
      if (selectedAssignee === 'UNASSIGNED') {
        matchesAssignee = !t.assignedTo;
      } else {
        matchesAssignee = t.assignedTo === selectedAssignee;
      }
    }

    return matchesSearch && matchesStatus && matchesPriority && matchesAssignee;
  });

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

  // Removed redundant isAgentOrAdmin check

  return (
    <div className="flex flex-col gap-8">
      {/* Welcome & Title Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-text-main">
            Ticket <span className="brand-heading-italic">Directory</span>
          </h2>
          <p className="text-sm text-text-muted mt-1">Browse, filter, and manage all support tickets.</p>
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



      {/* Filter Options Row */}
      <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm flex flex-col gap-6">
        {/* Search */}
        <div className="relative z-20">
          <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-text-muted">
            <Search className="w-5 h-5" />
          </span>
          <input
            type="text"
            placeholder="Search tickets by ID, subject, description, user..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-11 pr-4 py-3 bg-[#f9fafb] border border-gray-200 rounded-full text-text-main text-sm outline-none focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-150"
          />
          
          {/* Global Search Dropdown */}
          {searchQuery && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-xl border border-gray-150 overflow-hidden animate-slide-up flex flex-col max-h-[300px]">
              <div className="bg-gray-50/80 px-4 py-2 border-b border-gray-100 flex items-center justify-between">
                <span className="text-[10px] font-extrabold text-text-muted uppercase tracking-wider">Global Search Results</span>
                <span className="text-[10px] font-bold text-primary bg-primary/10 px-2 py-0.5 rounded-md">{globalSearchResults.length} found</span>
              </div>
              <div className="overflow-y-auto p-2">
                {globalSearchResults.length > 0 ? (
                  <div className="flex flex-col gap-1">
                    {globalSearchResults.map(ticket => (
                      <Link 
                        key={ticket.id} 
                        href={`/dashboard/tickets/${ticket.id}`}
                        className="flex items-center justify-between p-3 rounded-xl hover:bg-primary/5 border border-transparent hover:border-primary/20 transition-all group cursor-pointer"
                      >
                        <div className="flex flex-col gap-1">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-extrabold text-primary">#{ticket.id}</span>
                            <span className="text-sm font-bold text-text-main line-clamp-1">{ticket.subject}</span>
                          </div>
                          <div className="flex items-center gap-3 text-[10px] text-text-muted font-semibold">
                            <span className={`px-1.5 py-0.5 rounded-md text-[9px] uppercase tracking-wider ${getStatusColor(ticket.status)}`}>
                              {ticket.status.replace('_', ' ')}
                            </span>
                            <span>By: {ticket.createdBy}</span>
                          </div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-primary opacity-0 group-hover:opacity-100 transition-opacity -translate-x-2 group-hover:translate-x-0 duration-200" />
                      </Link>
                    ))}
                  </div>
                ) : (
                  <div className="py-8 px-4 text-center flex flex-col items-center justify-center text-text-muted">
                    <Search className="w-8 h-8 opacity-20 mb-3" />
                    <span className="text-sm font-bold">No results found for "{searchQuery}"</span>
                    <span className="text-xs mt-1 opacity-70">Try checking for typos or using different keywords</span>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Tag Filters & Agent Dropdown */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-6 items-center">
            {/* Status Pills */}
            <div className="flex flex-col gap-2">
              <span className="text-[10px] font-bold text-text-muted uppercase tracking-wider">Status</span>
              <div className="flex flex-wrap gap-1.5 bg-gray-50 p-1 rounded-full border border-gray-100">
                {['ALL', 'OPEN', 'IN_PROGRESS', 'RESOLVED', 'CLOSED'].map(status => {
                  const isStatusSelected = (val: string) => {
                    const status = val === 'IN PROGRESS' ? 'IN_PROGRESS' : val;
                    if (selectedStatus === 'UNRESOLVED') {
                      return status === 'OPEN' || status === 'IN_PROGRESS';
                    }
                    if (selectedStatus === 'RESOLVED_OR_CLOSED') {
                      return status === 'RESOLVED' || status === 'CLOSED';
                    }
                    return selectedStatus === status;
                  };
                  const isSelected = isStatusSelected(status);
                  return (
                    <button
                      key={status}
                      onClick={() => setSelectedStatus(status)}
                      className={`py-1.5 px-3.5 text-xs font-bold rounded-full transition-all duration-150 cursor-pointer ${
                        isSelected
                          ? 'bg-primary text-white shadow-sm'
                          : 'text-text-muted hover:text-primary'
                      }`}
                    >
                      {status.replace('_', ' ')}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Priority Pills */}
            <div className="flex flex-col gap-2">
              <span className="text-[10px] font-bold text-text-muted uppercase tracking-wider">Priority</span>
              <div className="flex flex-wrap gap-1.5 bg-gray-50 p-1 rounded-full border border-gray-100">
                {['ALL', 'LOW', 'MEDIUM', 'HIGH', 'URGENT'].map(priority => {
                  const isSelected = selectedPriority === 'URGENT_SLA'
                    ? (priority === 'HIGH' || priority === 'URGENT')
                    : selectedPriority === priority;
                  return (
                    <button
                      key={priority}
                      onClick={() => setSelectedPriority(priority)}
                      className={`py-1.5 px-3.5 text-xs font-bold rounded-full transition-all duration-150 cursor-pointer ${
                        isSelected
                          ? 'bg-primary text-white shadow-sm'
                          : 'text-text-muted hover:text-primary'
                      }`}
                    >
                      {priority}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Assignee Filter Dropdown */}
          {isAgentOrAdmin && (
            <div className="flex flex-col gap-2 w-full sm:w-auto min-w-[200px]">
              <span className="text-[10px] font-bold text-text-muted uppercase tracking-wider">Assignee</span>
              <div className="relative">
                <select
                  value={selectedAssignee}
                  onChange={(e) => setSelectedAssignee(e.target.value)}
                  className="w-full bg-[#f9fafb] border border-gray-200 rounded-full pl-4 pr-10 py-2.5 text-xs font-bold text-text-muted outline-none focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 appearance-none transition-all cursor-pointer text-ellipsis overflow-hidden whitespace-nowrap"
                >
                  <option value="ALL">All Assignees</option>
                  <option value="UNASSIGNED">Unassigned</option>
                  {usersList
                    .filter(u => u.role === 'ADMIN' || u.role === 'SUPPORT_AGENT')
                    .map(u => (
                      <option key={u.id} value={u.name}>
                        {u.name} ({u.role === 'ADMIN' ? 'Admin' : 'Agent'})
                      </option>
                    ))
                  }
                </select>
                <span className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none text-text-muted">
                  ▼
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Clear Filters Button */}
        {(searchQuery || selectedStatus !== 'ALL' || selectedPriority !== 'ALL' || selectedAssignee !== 'ALL') && (
          <div className="flex justify-end pt-2 border-t border-gray-50">
            <button
              onClick={handleClearFilters}
              className="text-xs font-bold text-primary hover:text-primary-hover hover:underline"
            >
              Clear all filters
            </button>
          </div>
        )}
      </div>

      {/* Grid View (Mobile) / Table View (Desktop) */}
      {loading ? (
        <div className="bg-white rounded-2xl p-16 border border-gray-100 shadow-sm flex flex-col items-center justify-center shimmer-wave">
          <span className="text-text-muted font-bold text-sm">Loading tickets database...</span>
        </div>
      ) : filteredTickets.length === 0 ? (
        <div className="bg-white rounded-2xl p-16 border border-gray-100 shadow-sm text-center flex flex-col items-center">
          <Ticket className="w-12 h-12 text-gray-300 mx-auto mb-4" />
          <h3 className="font-extrabold text-lg text-text-main">No tickets found</h3>
          <p className="text-sm text-text-muted mt-1 max-w-md mx-auto">
            {selectedAssignee !== 'ALL' && selectedAssignee !== 'UNASSIGNED' 
              ? `There are currently 0 tickets assigned to ${selectedAssignee} that match these status/priority filters.` 
              : "We couldn't find any tickets matching your selected filter criteria."}
          </p>
          {(selectedStatus !== 'ALL' || selectedPriority !== 'ALL' || selectedAssignee !== 'ALL') && (
            <button
              onClick={handleClearFilters}
              className="mt-6 bg-primary/10 hover:bg-primary/20 text-primary font-extrabold py-2.5 px-8 rounded-full transition-all cursor-pointer"
            >
              Clear All Filters
            </button>
          )}
        </div>
      ) : (
        <>
          {/* Desktop Table View */}
          <div className="hidden md:block bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-gray-50/70 border-b border-gray-100">
                  <th className="px-6 py-4 text-left text-xs font-bold text-text-muted uppercase tracking-wider">ID</th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-text-muted uppercase tracking-wider">Subject</th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-text-muted uppercase tracking-wider font-semibold">Priority</th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-text-muted uppercase tracking-wider font-semibold">Status</th>
                  {isAgentOrAdmin && <th className="px-6 py-4 text-left text-xs font-bold text-text-muted uppercase tracking-wider font-semibold">Creator</th>}
                  <th className="px-6 py-4 text-left text-xs font-bold text-text-muted uppercase tracking-wider font-semibold font-semibold">Assignee</th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-text-muted uppercase tracking-wider"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredTickets.map((ticket) => (
                  <tr key={ticket.id} className="hover:bg-primary/[0.03] transition-colors group">
                    <td className="px-6 py-4 text-sm font-bold text-text-muted">#{ticket.id}</td>
                    <td className="px-6 py-4 text-sm font-bold text-text-main max-w-xs truncate">{ticket.subject}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${getPriorityColor(ticket.priority)}`}>
                        <span className="w-1.5 h-1.5 rounded-full bg-current"></span>
                        {ticket.priority}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${getStatusColor(ticket.status)}`}>
                        {ticket.status.replace('_', ' ')}
                      </span>
                    </td>
                    {isAgentOrAdmin && <td className="px-6 py-4 text-sm text-text-muted">{ticket.createdBy}</td>}
                    <td className="px-6 py-4 text-sm font-semibold text-text-muted">
                      {ticket.assignedTo ? ticket.assignedTo : (
                        ticket.status === 'CLOSED' ? (
                          <span className="text-[10px] font-extrabold uppercase tracking-wider bg-gray-100 text-gray-500 px-2.5 py-1 rounded-full flex items-center gap-1 w-max border border-gray-200">
                            Closed by User
                          </span>
                        ) : isAgentOrAdmin ? (
                          <button onClick={(e) => handleClaimTicket(e, ticket.id)} className="text-[10px] font-extrabold uppercase tracking-wider bg-primary/10 text-primary hover:bg-primary hover:text-white px-2.5 py-1 rounded-full flex items-center gap-1 transition-colors cursor-pointer border border-primary/20">
                            <Zap className="w-3 h-3" /> Claim
                          </button>
                        ) : 'Unassigned'
                      )}
                    </td>
                    <td className="px-6 py-4 text-right">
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

          {/* Mobile Ticket Grid View */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:hidden gap-6">
            {filteredTickets.map((ticket) => (
              <Link
                key={ticket.id}
                href={`/dashboard/tickets/${ticket.id}`}
                className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200 flex flex-col gap-4 relative overflow-hidden"
              >
                {/* Priority top accent line (4px) */}
                <div className={`absolute top-0 left-0 right-0 h-1 border-t-4 ${
                  ticket.priority === 'URGENT' ? 'border-urgent-red' :
                  ticket.priority === 'HIGH' ? 'border-primary' :
                  ticket.priority === 'MEDIUM' ? 'border-warning-gold' :
                  'border-success-teal'
                }`}></div>

                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold text-text-muted">Ticket #{ticket.id}</span>
                  <span className={`inline-flex px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${getStatusColor(ticket.status)}`}>
                    {ticket.status.replace('_', ' ')}
                  </span>
                </div>

                <div>
                  <h4 className="font-extrabold text-text-main text-base line-clamp-1">{ticket.subject}</h4>
                  <p className="text-xs text-text-muted mt-1 line-clamp-2">{ticket.description}</p>
                </div>

                <div className="flex justify-between items-center pt-3 border-t border-gray-100 mt-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-text-muted">Assignee:</span>
                    {ticket.assignedTo ? (
                      <strong className="text-text-main text-xs">{ticket.assignedTo}</strong>
                    ) : ticket.status === 'CLOSED' ? (
                      <span className="text-[10px] font-extrabold uppercase tracking-wider bg-gray-100 text-gray-500 px-2 py-0.5 rounded-md border border-gray-200">
                        Closed by User
                      </span>
                    ) : (
                      isAgentOrAdmin ? (
                        <button onClick={(e) => handleClaimTicket(e, ticket.id)} className="text-[10px] font-extrabold uppercase bg-primary/10 text-primary hover:bg-primary hover:text-white px-2 py-0.5 rounded-md flex items-center gap-1 transition-colors cursor-pointer">
                          Claim
                        </button>
                      ) : <strong className="text-text-main text-xs">Unassigned</strong>
                    )}
                  </div>
                  <span className={`inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-md border ${getPriorityColor(ticket.priority)}`}>
                    {ticket.priority}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </>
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

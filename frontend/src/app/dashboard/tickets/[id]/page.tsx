"use client";
import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { fetchWithAuth, API_URL } from '@/lib/api';
import { Star, MessageSquare, Paperclip, Clock, ShieldAlert, ArrowLeft, Send, Check } from 'lucide-react';

export default function TicketDetail() {
  const [ticket, setTicket] = useState<any>(null);
  const [comments, setComments] = useState<any[]>([]);
  const [newComment, setNewComment] = useState('');
  const [loading, setLoading] = useState(true);
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState<number | null>(null);
  const [feedback, setFeedback] = useState('');
  const [user, setUser] = useState<any>(null);
  
  // Custom Toast state
  const [toast, setToast] = useState<{message: string, type: 'success'|'error'} | null>(null);

  const showToast = (message: string, type: 'success' | 'error' = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };
  
  // Reassignment & Uploads state
  const [agents, setAgents] = useState<any[]>([]);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);

  const params = useParams();
  const id = params.id;
  const router = useRouter();

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (!userData) {
      router.push('/login');
      return;
    }
    const parsedUser = JSON.parse(userData);
    setUser(parsedUser);
    loadData();

    if (parsedUser.role === 'ADMIN' || parsedUser.role === 'SUPPORT_AGENT') {
      loadAgents();
    }
  }, [id, router]);

  const loadData = async () => {
    try {
      const [ticketData, commentsData] = await Promise.all([
        fetchWithAuth(`/tickets/${id}`),
        fetchWithAuth(`/tickets/${id}/comments`)
      ]);
      setTicket(ticketData);
      setComments(commentsData);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const loadAgents = async () => {
    try {
      const usersData = await fetchWithAuth('/users');
      const filteredAgents = usersData.filter((u: any) => u.role === 'ADMIN' || u.role === 'SUPPORT_AGENT');
      setAgents(filteredAgents);
    } catch (err) {
      console.error('Failed to load agents', err);
    }
  };

  const handleAddComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    try {
      await fetchWithAuth(`/tickets/${id}/comments`, {
        method: 'POST',
        body: JSON.stringify({ message: newComment }),
      });
      setNewComment('');
      loadData();
    } catch (err) {
      showToast('Failed to add comment', 'error');
    }
  };

  const handleStatusChange = async (status: string) => {
    try {
      await fetchWithAuth(`/tickets/${id}/status?status=${status}`, {
        method: 'PUT',
      });
      loadData();
      showToast('Status updated successfully');
    } catch (err) {
      showToast('Failed to update status', 'error');
    }
  };

  const handleAssignChange = async (agentId: string) => {
    if (!agentId) return;
    try {
      await fetchWithAuth(`/tickets/${id}/assign?agentId=${agentId}`, {
        method: 'PUT',
      });
      loadData();
      showToast('Ticket assigned successfully!');
    } catch (err) {
      showToast('Failed to assign ticket', 'error');
    }
  };

  const handleRate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await fetchWithAuth(`/tickets/${id}/rate`, {
        method: 'POST',
        body: JSON.stringify({ rating, feedback }),
      });
      loadData();
      showToast('Rating submitted!');
    } catch (err) {
      showToast('Failed to submit rating', 'error');
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedFile) return;
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append('file', selectedFile);

      const token = localStorage.getItem('token');
      const res = await fetch(`${API_URL}/tickets/${id}/attachments`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`
        },
        body: formData
      });

      if (!res.ok) throw new Error('Upload failed');

      setSelectedFile(null);
      const fileInput = document.getElementById('file-input') as HTMLInputElement;
      if (fileInput) fileInput.value = '';
      loadData();
      showToast('File attached successfully!');
    } catch (err) {
      showToast('Failed to upload file', 'error');
    } finally {
      setUploading(false);
    }
  };

  const handleDownload = async (attachmentId: number, fileName: string) => {
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`${API_URL}/attachments/${attachmentId}`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      if (!res.ok) throw new Error('Download failed');
      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      a.remove();
    } catch (err) {
      showToast('Failed to download file', 'error');
    }
  };

  if (loading) return <div className="flex items-center justify-center min-h-[60vh] text-text-muted font-bold text-sm">Loading ticket details...</div>;
  if (!ticket) return <div className="flex items-center justify-center min-h-[60vh] text-text-muted font-bold text-sm">Ticket not found.</div>;

  const isCreator = user?.name === ticket.createdBy;
  const isAgentOrAdmin = user?.role === 'ADMIN' || user?.role === 'SUPPORT_AGENT';

  // Stepper steps configuration
  const steps = ['OPEN', 'IN_PROGRESS', 'RESOLVED', 'CLOSED'];
  const currentStepIdx = steps.indexOf(ticket.status);

  const getPriorityBadgeColor = (prio: string) => {
    switch (prio) {
      case 'URGENT': return 'bg-urgent-red/10 text-urgent-red border border-urgent-red/20';
      case 'HIGH': return 'bg-primary/10 text-primary border border-primary/20';
      case 'MEDIUM': return 'bg-warning-gold/10 text-warning-gold border border-warning-gold/20';
      default: return 'bg-success-teal/10 text-success-teal border border-success-teal/20';
    }
  };

  return (
    <div className="flex flex-col gap-6 max-w-6xl mx-auto relative">
      {/* Toast Notification */}
      {toast && (
        <div className={`fixed bottom-6 right-6 z-50 p-4 rounded-xl shadow-2xl border flex items-center gap-3 animate-slide-up ${
          toast.type === 'success' ? 'bg-success-teal/10 border-success-teal/20 text-success-teal' : 'bg-urgent-red/10 border-urgent-red/20 text-urgent-red'
        }`}>
          {toast.type === 'success' ? <Check className="w-5 h-5" /> : <ShieldAlert className="w-5 h-5" />}
          <span className="text-sm font-bold">{toast.message}</span>
        </div>
      )}

      {/* Back link */}
      <div>
        <button onClick={() => router.back()} className="inline-flex items-center gap-2 text-sm font-bold text-text-muted hover:text-primary transition-colors">
          <ArrowLeft className="w-4.5 h-4.5" />
          <span>Back to Dashboard</span>
        </button>
      </div>

      {/* Stepper progress tracker */}
      <div className="bg-white rounded-2xl p-6 md:p-8 border border-gray-100 shadow-sm">
        <div className="relative flex justify-between items-center w-full max-w-3xl mx-auto">
          {/* Stepper connecting line */}
          <div className="absolute top-1/2 left-0 right-0 h-1 bg-gray-150 -translate-y-1/2 z-0"></div>
          <div 
            className="absolute top-1/2 left-0 h-1 bg-primary -translate-y-1/2 z-0 transition-all duration-300"
            style={{ width: `${(Math.max(0, currentStepIdx) / (steps.length - 1)) * 100}%` }}
          ></div>

          {/* Stepper nodes */}
          {steps.map((step, idx) => {
            const isCompleted = idx <= currentStepIdx;
            const isActive = idx === currentStepIdx;
            return (
              <div key={step} className="flex flex-col items-center gap-2 relative z-10">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs border-2 transition-all duration-300 ${
                  isActive ? 'bg-primary border-primary text-white ring-4 ring-primary/20' :
                  isCompleted ? 'bg-primary border-primary text-white' :
                  'bg-white border-gray-200 text-text-muted'
                }`}>
                  {isCompleted ? <Check className="w-4 h-4" /> : idx + 1}
                </div>
                <span className={`text-[10px] font-bold tracking-wider uppercase ${
                  isActive ? 'text-primary' : 'text-text-muted'
                }`}>
                  {step.replace('_', ' ')}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Main Content (Tickets & Discussion) */}
        <div className="lg:col-span-8 flex flex-col gap-8">
          {/* Ticket Header & details */}
          <div className="bg-white rounded-2xl p-6 md:p-8 border border-gray-100 shadow-sm flex flex-col gap-4">
            <div className="flex justify-between items-start gap-4">
              <h2 className="text-2xl font-black text-text-main leading-tight">{ticket.subject}</h2>
              <span className={`px-3.5 py-1 rounded-full text-xs font-bold shrink-0 ${getPriorityBadgeColor(ticket.priority)}`}>
                {ticket.priority} Priority
              </span>
            </div>
            <div className="p-4 bg-bg-lavender/50 border border-gray-100 rounded-xl">
              <p className="text-sm text-text-muted leading-relaxed whitespace-pre-wrap">{ticket.description}</p>
            </div>
            <div className="flex flex-wrap gap-x-6 gap-y-2 pt-4 border-t border-gray-100 text-xs text-text-muted font-semibold">
              <span>Opened by: <strong className="text-text-main">{ticket.createdBy}</strong></span>
              <span>•</span>
              <span>Assigned agent: <strong className="text-text-main">{ticket.assignedTo || 'Unassigned'}</strong></span>
              {ticket.createdAt && (
                <>
                  <span>•</span>
                  <span>Date: <strong className="text-text-main">{new Date(ticket.createdAt).toLocaleDateString()}</strong></span>
                </>
              )}
            </div>
          </div>

          {/* Attachments Section */}
          <div className="bg-white rounded-2xl p-6 md:p-8 border border-gray-100 shadow-sm flex flex-col gap-4">
            <h3 className="text-base font-bold text-text-main flex items-center gap-2">
              <Paperclip className="w-5 h-5 text-primary" />
              <span>Attachments</span>
            </h3>

            {ticket.attachments && ticket.attachments.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {ticket.attachments.map((att: any) => (
                  <div key={att.id} className="flex items-center justify-between p-3.5 bg-gray-50 border border-gray-100 rounded-xl text-xs">
                    <div className="flex items-center gap-2 overflow-hidden mr-2">
                      <Paperclip className="w-4 h-4 text-text-muted shrink-0" />
                      <div className="truncate">
                        <span className="font-bold text-text-main block truncate">{att.fileName}</span>
                        <span className="text-[10px] text-text-muted block">Attached by {att.uploadedBy}</span>
                      </div>
                    </div>
                    <button 
                      onClick={() => handleDownload(att.id, att.fileName)} 
                      className="text-xs font-bold text-primary hover:text-primary-hover shrink-0"
                    >
                      Download
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-text-muted italic">No files attached to this ticket.</p>
            )}

            {ticket.status !== 'CLOSED' && (
              <form onSubmit={handleUpload} className="flex gap-3 items-center mt-2 border-t border-gray-50 pt-4">
                <input
                  type="file"
                  id="file-input"
                  onChange={handleFileChange}
                  className="flex-1 text-xs text-text-muted file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-bold file:bg-primary/10 file:text-primary hover:file:bg-primary/20 file:cursor-pointer cursor-pointer border border-dashed border-gray-200 rounded-full p-1 bg-gray-50/50"
                  required
                />
                <button 
                  type="submit" 
                  disabled={uploading || !selectedFile} 
                  className="bg-primary hover:bg-primary-hover text-white text-xs font-bold py-2.5 px-5 rounded-full transition-all shadow-md shadow-primary/10 disabled:opacity-50 disabled:cursor-not-allowed shrink-0 cursor-pointer"
                >
                  {uploading ? 'Attaching...' : 'Attach File'}
                </button>
              </form>
            )}
          </div>

          {/* Discussion comments thread */}
          <div className="bg-white rounded-2xl p-6 md:p-8 border border-gray-100 shadow-sm flex flex-col gap-6">
            <h3 className="text-base font-bold text-text-main flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-primary" />
              <span>Discussion Thread</span>
            </h3>

            {/* Comment Thread bubbles */}
            <div className="flex flex-col gap-4 max-h-[400px] overflow-y-auto pr-2">
              {comments.length === 0 ? (
                <p className="text-sm text-text-muted italic text-center py-4">No messages posted yet. Start the conversation!</p>
              ) : (
                comments.map((comment) => {
                  const isCurrentUser = comment.userName === user?.name;
                  return (
                    <div 
                      key={comment.id} 
                      className={`flex flex-col max-w-[85%] rounded-2xl p-4 text-sm ${
                        isCurrentUser 
                          ? 'bg-primary text-white self-end rounded-tr-none' 
                          : 'bg-gray-100 text-text-main self-start rounded-tl-none'
                      }`}
                    >
                      <div className="flex items-center gap-2 mb-1.5 text-[10px] font-bold tracking-wide uppercase opacity-75">
                        <span>{comment.userName}</span>
                        <span>•</span>
                        <span>{comment.userRole}</span>
                      </div>
                      <p className="leading-relaxed whitespace-pre-wrap">{comment.message}</p>
                      <span className="text-[9px] mt-1.5 self-end opacity-60">
                        {new Date(comment.createdAt).toLocaleString()}
                      </span>
                    </div>
                  );
                })
              )}
            </div>

            {/* Post comment input */}
            {ticket.status !== 'CLOSED' && (
              <form onSubmit={handleAddComment} className="flex gap-3 border-t border-gray-100 pt-4 mt-2">
                <textarea
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  placeholder="Type your message here..."
                  className="flex-1 bg-[#f9fafb] border border-gray-200 rounded-full px-5 py-2.5 text-sm text-text-main outline-none focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 resize-none h-11 transition-all"
                  required
                />
                <button type="submit" className="bg-primary hover:bg-primary-hover text-white p-3 rounded-full transition-all shadow-md shadow-primary/20 flex items-center justify-center cursor-pointer">
                  <Send className="w-5 h-5" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Sidebar Controls */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm flex flex-col gap-5">
            <h3 className="text-base font-bold text-text-main">Ticket Management</h3>

            {/* Stepper Status Indicator Info */}
            <div className="flex flex-col gap-1.5 p-3.5 bg-gray-50 border border-gray-100 rounded-xl">
              <span className="text-[10px] font-bold text-text-muted uppercase tracking-wider block">Current Status</span>
              <span className="text-sm font-extrabold text-primary uppercase block">{ticket.status.replace('_', ' ')}</span>
            </div>

            {/* Status Change Buttons */}
            <div className="flex flex-col gap-2.5">
              {ticket.status !== 'CLOSED' && (
                <>
                  {ticket.status === 'OPEN' && isAgentOrAdmin && (
                    <button 
                      onClick={() => handleStatusChange('IN_PROGRESS')} 
                      className="w-full bg-[#fcf8e3] text-warning-gold hover:bg-[#faebcc] border border-warning-gold/30 font-bold py-2.5 px-4 rounded-full text-xs transition-all duration-150 text-center cursor-pointer"
                    >
                      Start Work (Mark In Progress)
                    </button>
                  )}
                  {ticket.status !== 'RESOLVED' && isAgentOrAdmin && (
                    <button 
                      onClick={() => handleStatusChange('RESOLVED')} 
                      className="w-full bg-[#dcfce7] text-success-teal hover:bg-[#bbf7d0] border border-success-teal/30 font-bold py-2.5 px-4 rounded-full text-xs transition-all duration-150 text-center cursor-pointer"
                    >
                      Resolve Ticket
                    </button>
                  )}
                  {(isAgentOrAdmin || isCreator) && (
                    <button 
                      onClick={() => handleStatusChange('CLOSED')} 
                      className="w-full bg-[#fee2e2] text-urgent-red hover:bg-[#fecaca] border border-urgent-red/30 font-bold py-2.5 px-4 rounded-full text-xs transition-all duration-150 text-center cursor-pointer"
                    >
                      Close Ticket
                    </button>
                  )}
                </>
              )}
            </div>

            {/* Reassign Agent selector dropdown */}
            {isAgentOrAdmin && !(ticket.status === 'CLOSED' && !ticket.assignedTo) && (
              <div className="border-t border-gray-100 pt-4 flex flex-col gap-1.5">
                <label className="text-[10px] font-bold text-text-muted uppercase tracking-wider block">Assign Agent</label>
                <div className="relative">
                  <select
                    value={agents.find(a => a.name === ticket.assignedTo)?.id || ''}
                    onChange={(e) => handleAssignChange(e.target.value)}
                    className="w-full bg-[#f9fafb] border border-gray-200 rounded-full px-4 py-2.5 text-xs font-bold text-text-muted outline-none focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 appearance-none transition-all cursor-pointer"
                  >
                    <option value="" disabled>Choose agent...</option>
                    {agents.map(agent => (
                      <option key={agent.id} value={agent.id}>
                        {agent.name} ({agent.role === 'ADMIN' ? 'Admin' : 'Agent'})
                      </option>
                    ))}
                  </select>
                  <span className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none text-text-muted">
                    ▼
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Rating Section (Visible to user only when resolved/closed) */}
          {isCreator && (ticket.status === 'RESOLVED' || ticket.status === 'CLOSED') && !ticket.rating && (
            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm flex flex-col gap-4">
              <h3 className="text-base font-bold text-text-main">Rate Support</h3>
              <form onSubmit={handleRate} className="flex flex-col gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-text-muted uppercase tracking-wider">Rating Score</label>
                  <div className="flex gap-1.5 items-center">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={`w-6 h-6 cursor-pointer transition-colors duration-150 ${
                          star <= (hoverRating ?? rating)
                            ? 'text-warning-gold fill-current'
                            : 'text-gray-300'
                        }`}
                        onMouseEnter={() => setHoverRating(star)}
                        onMouseLeave={() => setHoverRating(null)}
                        onClick={() => setRating(star)}
                      />
                    ))}
                  </div>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-text-muted uppercase tracking-wider">Feedback Comment</label>
                  <textarea
                    value={feedback}
                    onChange={(e) => setFeedback(e.target.value)}
                    placeholder="How did we do?"
                    className="w-full bg-[#f9fafb] border border-gray-200 rounded-3xl px-4 py-2.5 text-xs text-text-main outline-none focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 resize-none h-20 transition-all"
                  />
                </div>
                <button type="submit" className="w-full bg-primary hover:bg-primary-hover text-white font-bold py-2.5 px-4 rounded-full text-xs transition-all shadow-md shadow-primary/20 cursor-pointer">
                  Submit Feedback
                </button>
              </form>
            </div>
          )}

          {/* Persistent Rating display details */}
          {ticket.rating && (
            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm flex flex-col gap-3">
              <h3 className="text-base font-bold text-text-main">Resolution Feedback</h3>
              <div className="flex text-warning-gold font-extrabold text-lg gap-0.5">
                {'★'.repeat(ticket.rating)}{'☆'.repeat(5 - ticket.rating)}
              </div>
              {ticket.feedback && (
                <p className="text-xs text-text-muted italic bg-bg-lavender/50 border border-gray-50 rounded-xl p-3.5">
                  "{ticket.feedback}"
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

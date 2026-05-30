import { useState } from 'react';
import { fetchWithAuth } from '@/lib/api';
import { Ticket, X } from 'lucide-react';
import toast from 'react-hot-toast';

const LeapLogo = ({ className = "w-8 h-8" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="40" height="40" rx="10" fill="#4F46E5" />
    <path d="M12 15L20 11L28 15V25L20 29L12 25V15Z" fill="white" opacity="0.2" />
    <path d="M20 13V27M20 13C17 11 13 13 13 15V26C13 24 17 22 20 23M20 13C23 11 27 13 27 15V26C27 24 23 22 20 23" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function CreateTicketModal({ onClose, onTicketCreated }: any) {
  const [subject, setSubject] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('LOW');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await fetchWithAuth('/tickets', {
        method: 'POST',
        body: JSON.stringify({ subject, description, priority }),
      });
      toast.success('Successfully raised the new ticket!');
      window.dispatchEvent(new Event('ticket-created'));
      onTicketCreated();
      onClose();
    } catch (err) {
      toast.error('Failed to create ticket');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-6 z-50 animate-fade-in">
      <div className="w-full max-w-[520px] bg-white rounded-3xl p-8 shadow-2xl border border-gray-100 relative animate-slide-up">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 text-text-muted hover:text-text-main transition-colors p-1 hover:bg-gray-100 rounded-lg cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
            <LeapLogo className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-black text-text-main">
              Raise a <span className="brand-heading-italic">Support Ticket</span>
            </h2>
            <p className="text-xs text-text-muted mt-0.5">Let us know what issue you are experiencing.</p>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-bold text-text-muted uppercase tracking-wider">Subject</label>
            <input
              type="text"
              placeholder="e.g., Cannot connect to VPN server"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              required
              className="w-full px-5 py-3 bg-[#f9fafb] border border-gray-200 rounded-full text-sm text-text-main outline-none focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-150"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-bold text-text-muted uppercase tracking-wider">Detailed Description</label>
            <textarea
              placeholder="Provide context, error messages, and reproduction steps..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
              className="w-full px-5 py-3 bg-[#f9fafb] border border-gray-200 rounded-3xl text-sm text-text-main outline-none focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-150 min-h-[140px] resize-y"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-bold text-text-muted uppercase tracking-wider">Priority Level</label>
            <div className="relative">
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                className="w-full bg-[#f9fafb] border border-gray-200 rounded-full px-5 py-3 text-xs font-bold text-text-muted outline-none focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 appearance-none transition-all cursor-pointer"
              >
                <option value="LOW">Low - General query or non-blocking issue</option>
                <option value="MEDIUM">Medium - Performance issue or workarounds available</option>
                <option value="HIGH">High - Crucial systems impacted but not fully offline</option>
                <option value="URGENT">Urgent - Blocking critical operations / System offline</option>
              </select>
              <span className="absolute inset-y-0 right-0 flex items-center pr-5 pointer-events-none text-text-muted">
                ▼
              </span>
            </div>
          </div>

          {/* Form Actions */}
          <div className="flex justify-end gap-3 mt-4 border-t border-gray-50 pt-5">
            <button
              type="button"
              onClick={onClose}
              className="bg-gray-100 hover:bg-gray-200 text-text-main text-xs font-bold py-3 px-6 rounded-full transition-all cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="bg-primary hover:bg-primary-hover text-white text-xs font-bold py-3 px-6 rounded-full transition-all shadow-md shadow-primary/25 disabled:opacity-50 disabled:cursor-not-allowed hover:scale-[1.01] active:scale-[0.99] duration-150 cursor-pointer"
            >
              {loading ? 'Submitting...' : 'Submit Ticket'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}


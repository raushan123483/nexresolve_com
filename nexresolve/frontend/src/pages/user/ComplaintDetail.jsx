import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { complaintService } from '../../services/complaintService';
import { useToast } from '../../context/ToastContext';
import { StatusBadge, PriorityBadge } from '../../components/common/StatusBadge';
import Loader from '../../components/common/Loader';

const ComplaintDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const toast = useToast();
  const [complaint, setComplaint] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    complaintService.getById(id)
      .then(res => setComplaint(res.data.complaint))
      .catch(() => { toast.error('Complaint not found'); navigate(-1); })
      .finally(() => setLoading(false));
  }, [id]); // eslint-disable-line

  if (loading) return <div className="flex items-center justify-center h-64"><Loader size="lg" /></div>;
  if (!complaint) return null;

  const timeline = [
    { label: 'Submitted', date: complaint.createdAt, done: true },
    { label: 'In Progress', date: complaint.status !== 'Pending' ? complaint.updatedAt : null, done: ['In Progress', 'Resolved', 'Rejected'].includes(complaint.status) },
    { label: 'Resolved', date: complaint.resolvedAt, done: complaint.status === 'Resolved' },
  ];

  return (
    <div className="max-w-3xl space-y-5">
      {/* Back */}
      <button onClick={() => navigate(-1)} className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-800 transition-colors">
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        Back
      </button>

      {/* Header card */}
      <div className="card p-6">
        <div className="flex items-start justify-between gap-4 mb-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="font-mono text-xs text-gray-400 bg-gray-50 px-2 py-0.5 rounded border border-gray-100">
                {complaint.complaintId}
              </span>
              <PriorityBadge priority={complaint.priority} />
            </div>
            <h1 className="text-lg font-bold text-gray-900">{complaint.title}</h1>
          </div>
          <StatusBadge status={complaint.status} />
        </div>

        {/* Meta */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 py-4 border-t border-b border-gray-100 mb-4">
          <div>
            <p className="text-xs text-gray-400 mb-0.5">Category</p>
            <p className="text-sm font-medium text-gray-700">{complaint.category}</p>
          </div>
          <div>
            <p className="text-xs text-gray-400 mb-0.5">Submitted by</p>
            <p className="text-sm font-medium text-gray-700">{complaint.userId?.name}</p>
          </div>
          <div>
            <p className="text-xs text-gray-400 mb-0.5">Date</p>
            <p className="text-sm font-medium text-gray-700">{new Date(complaint.createdAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</p>
          </div>
        </div>

        <div>
          <p className="text-xs font-medium text-gray-400 mb-2 uppercase tracking-wider">Description</p>
          <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-line">{complaint.description}</p>
        </div>

        {/* Admin note */}
        {complaint.adminNote && (
          <div className="mt-5 p-4 bg-brand-50 rounded-lg border border-brand-100">
            <p className="text-xs font-semibold text-brand-700 mb-1 uppercase tracking-wide">Admin Response</p>
            <p className="text-sm text-brand-800">{complaint.adminNote}</p>
          </div>
        )}
      </div>

      {/* Timeline */}
      <div className="card p-6">
        <h2 className="text-sm font-semibold text-gray-900 mb-5">Status Timeline</h2>
        <div className="space-y-4">
          {timeline.map((step, i) => (
            <div key={i} className="flex items-start gap-3">
              <div className={`w-5 h-5 rounded-full flex-shrink-0 flex items-center justify-center mt-0.5 ${
                step.done ? 'bg-brand-600' : 'bg-gray-200'
              }`}>
                {step.done ? (
                  <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                ) : (
                  <div className="w-1.5 h-1.5 bg-gray-400 rounded-full" />
                )}
              </div>
              <div>
                <p className={`text-sm font-medium ${step.done ? 'text-gray-900' : 'text-gray-400'}`}>
                  {step.label}
                </p>
                {step.date && (
                  <p className="text-xs text-gray-400 mt-0.5">
                    {new Date(step.date).toLocaleString()}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ComplaintDetail;
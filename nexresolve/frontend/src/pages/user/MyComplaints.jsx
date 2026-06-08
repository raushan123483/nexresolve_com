import React, { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { complaintService } from '../../services/complaintService';
import { useToast } from '../../context/ToastContext';
import { StatusBadge, PriorityBadge } from '../../components/common/StatusBadge';
import Pagination from '../../components/common/Pagination';
import Loader from '../../components/common/Loader';
import EmptyState from '../../components/common/EmptyState';

const STATUSES = ['', 'Pending', 'In Progress', 'Resolved', 'Rejected'];
const CATEGORIES = ['', 'Technical', 'Billing', 'Service', 'Product', 'Delivery', 'Staff', 'Other'];

const MyComplaints = () => {
  const toast = useToast();
  const [complaints, setComplaints] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ status: '', category: '', search: '', page: 1 });

  const fetchComplaints = useCallback(async () => {
    setLoading(true);
    try {
      const params = { page: filters.page, limit: 10 };
      if (filters.status) params.status = filters.status;
      if (filters.category) params.category = filters.category;
      if (filters.search) params.search = filters.search;

      const res = await complaintService.getMyComplaints(params);
      setComplaints(res.data.complaints);
      setPagination(res.data.pagination);
    } catch {
      toast.error('Failed to load complaints');
    } finally {
      setLoading(false);
    }
  }, [filters]); // eslint-disable-line

  useEffect(() => { fetchComplaints(); }, [fetchComplaints]);

  const handleFilter = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value, page: 1 }));
  };

  return (
    <div className="max-w-5xl space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="page-title">My Complaints</h1>
          <p className="text-sm text-gray-500 mt-0.5">Track and manage your submitted complaints</p>
        </div>
        <Link to="/complaints/new" className="btn-primary">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          New
        </Link>
      </div>

      {/* Filters */}
      <div className="card px-4 py-3.5 flex flex-wrap gap-3 items-center">
        <div className="flex-1 min-w-48">
          <input
            type="text"
            placeholder="Search by title or ID..."
            value={filters.search}
            onChange={e => handleFilter('search', e.target.value)}
            className="input-field text-xs py-1.5"
          />
        </div>
        <select
          value={filters.status}
          onChange={e => handleFilter('status', e.target.value)}
          className="input-field text-xs py-1.5 w-auto"
        >
          {STATUSES.map(s => <option key={s} value={s}>{s || 'All Statuses'}</option>)}
        </select>
        <select
          value={filters.category}
          onChange={e => handleFilter('category', e.target.value)}
          className="input-field text-xs py-1.5 w-auto"
        >
          {CATEGORIES.map(c => <option key={c} value={c}>{c || 'All Categories'}</option>)}
        </select>
        {(filters.status || filters.category || filters.search) && (
          <button
            onClick={() => setFilters({ status: '', category: '', search: '', page: 1 })}
            className="text-xs text-gray-500 hover:text-gray-800 transition-colors"
          >
            Clear
          </button>
        )}
      </div>

      {/* Table */}
      <div className="card overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center py-16">
            <Loader size="md" />
          </div>
        ) : complaints.length === 0 ? (
          <EmptyState
            title="No complaints found"
            description={filters.search || filters.status || filters.category
              ? 'Try adjusting your filters.'
              : 'Submit your first complaint to get started.'}
            action={
              !filters.search && !filters.status && !filters.category
                ? <Link to="/complaints/new" className="btn-primary text-xs">Submit Complaint</Link>
                : null
            }
          />
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-100 bg-gray-50/50">
                    <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500">ID</th>
                    <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500">Title</th>
                    <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 hidden md:table-cell">Category</th>
                    <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 hidden sm:table-cell">Priority</th>
                    <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500">Status</th>
                    <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 hidden lg:table-cell">Date</th>
                    <th className="px-5 py-3" />
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {complaints.map(c => (
                    <tr key={c._id} className="hover:bg-gray-50/50 transition-colors">
                      <td className="px-5 py-3.5 font-mono text-xs text-gray-400">{c.complaintId}</td>
                      <td className="px-5 py-3.5">
                        <p className="font-medium text-gray-800 text-sm truncate max-w-[180px]">{c.title}</p>
                      </td>
                      <td className="px-5 py-3.5 hidden md:table-cell">
                        <span className="text-xs text-gray-500">{c.category}</span>
                      </td>
                      <td className="px-5 py-3.5 hidden sm:table-cell">
                        <PriorityBadge priority={c.priority} />
                      </td>
                      <td className="px-5 py-3.5">
                        <StatusBadge status={c.status} />
                      </td>
                      <td className="px-5 py-3.5 hidden lg:table-cell text-xs text-gray-400">
                        {new Date(c.createdAt).toLocaleDateString()}
                      </td>
                      <td className="px-5 py-3.5 text-right">
                        <Link
                          to={`/complaints/${c._id}`}
                          className="text-xs font-medium text-brand-600 hover:underline"
                        >
                          View
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="px-5 border-t border-gray-100">
              <Pagination
                pagination={pagination}
                onPageChange={(p) => setFilters(prev => ({ ...prev, page: p }))}
              />
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default MyComplaints;
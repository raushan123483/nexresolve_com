import React, { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { complaintService } from '../../services/complaintService';
import { useToast } from '../../context/ToastContext';
import { StatusBadge, PriorityBadge } from '../../components/common/StatusBadge';
import Pagination from '../../components/common/Pagination';
import Loader from '../../components/common/Loader';
import EmptyState from '../../components/common/EmptyState';
import Modal from '../../components/common/Modal';
import ConfirmDialog from '../../components/common/ConfirmDialog';

const STATUSES = ['', 'Pending', 'In Progress', 'Resolved', 'Rejected'];
const CATEGORIES = ['', 'Technical', 'Billing', 'Service', 'Product', 'Delivery', 'Staff', 'Other'];

const AdminComplaints = () => {
  const toast = useToast();
  const [complaints, setComplaints] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ status: '', category: '', search: '', page: 1 });

  // Update status modal
  const [selectedComplaint, setSelectedComplaint] = useState(null);
  const [statusForm, setStatusForm] = useState({ status: '', adminNote: '' });
  const [statusLoading, setStatusLoading] = useState(false);

  // Delete confirm
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const fetchComplaints = useCallback(async () => {
    setLoading(true);
    try {
      const params = { page: filters.page, limit: 10 };
      if (filters.status) params.status = filters.status;
      if (filters.category) params.category = filters.category;
      if (filters.search) params.search = filters.search;
      const res = await complaintService.getAll(params);
      setComplaints(res.data.complaints);
      setPagination(res.data.pagination);
    } catch {
      toast.error('Failed to load complaints');
    } finally {
      setLoading(false);
    }
  }, [filters]); // eslint-disable-line

  useEffect(() => { fetchComplaints(); }, [fetchComplaints]);

  const openStatusModal = (c) => {
    setSelectedComplaint(c);
    setStatusForm({ status: c.status, adminNote: c.adminNote || '' });
  };

  const handleStatusUpdate = async () => {
    setStatusLoading(true);
    try {
      await complaintService.updateStatus(selectedComplaint._id, statusForm);
      toast.success('Complaint updated');
      setSelectedComplaint(null);
      fetchComplaints();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Update failed');
    } finally {
      setStatusLoading(false);
    }
  };

  const handleDelete = async () => {
    setDeleteLoading(true);
    try {
      await complaintService.delete(deleteTarget._id);
      toast.success('Complaint deleted');
      setDeleteTarget(null);
      fetchComplaints();
    } catch {
      toast.error('Delete failed');
    } finally {
      setDeleteLoading(false);
    }
  };

  return (
    <div className="max-w-6xl space-y-5">
      <div>
        <h1 className="page-title">Manage Complaints</h1>
        <p className="text-sm text-gray-500 mt-0.5">Review and update complaint statuses</p>
      </div>

      {/* Filters */}
      <div className="card px-4 py-3.5 flex flex-wrap gap-3 items-center">
        <div className="flex-1 min-w-48">
          <input
            type="text"
            placeholder="Search by title or ID..."
            value={filters.search}
            onChange={e => setFilters(p => ({ ...p, search: e.target.value, page: 1 }))}
            className="input-field text-xs py-1.5"
          />
        </div>
        <select
          value={filters.status}
          onChange={e => setFilters(p => ({ ...p, status: e.target.value, page: 1 }))}
          className="input-field text-xs py-1.5 w-auto"
        >
          {STATUSES.map(s => <option key={s} value={s}>{s || 'All Statuses'}</option>)}
        </select>
        <select
          value={filters.category}
          onChange={e => setFilters(p => ({ ...p, category: e.target.value, page: 1 }))}
          className="input-field text-xs py-1.5 w-auto"
        >
          {CATEGORIES.map(c => <option key={c} value={c}>{c || 'All Categories'}</option>)}
        </select>
        {(filters.status || filters.category || filters.search) && (
          <button onClick={() => setFilters({ status: '', category: '', search: '', page: 1 })} className="text-xs text-gray-500 hover:text-gray-800">
            Clear
          </button>
        )}
      </div>

      {/* Table */}
      <div className="card overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center py-16"><Loader /></div>
        ) : complaints.length === 0 ? (
          <EmptyState title="No complaints found" description="Try adjusting your filters." />
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-100 bg-gray-50/50">
                    <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500">ID</th>
                    <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500">Title</th>
                    <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 hidden md:table-cell">User</th>
                    <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 hidden lg:table-cell">Category</th>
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
                        <Link to={`/complaints/${c._id}`} className="font-medium text-gray-800 hover:text-brand-600 truncate max-w-[160px] block">
                          {c.title}
                        </Link>
                      </td>
                      <td className="px-5 py-3.5 hidden md:table-cell text-xs text-gray-500">{c.userId?.name}</td>
                      <td className="px-5 py-3.5 hidden lg:table-cell text-xs text-gray-500">{c.category}</td>
                      <td className="px-5 py-3.5 hidden sm:table-cell"><PriorityBadge priority={c.priority} /></td>
                      <td className="px-5 py-3.5"><StatusBadge status={c.status} /></td>
                      <td className="px-5 py-3.5 hidden lg:table-cell text-xs text-gray-400">
                        {new Date(c.createdAt).toLocaleDateString()}
                      </td>
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-2 justify-end">
                          <button
                            onClick={() => openStatusModal(c)}
                            className="text-xs font-medium text-brand-600 hover:underline"
                          >
                            Update
                          </button>
                          <button
                            onClick={() => setDeleteTarget(c)}
                            className="text-xs font-medium text-red-500 hover:underline"
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="px-5 border-t border-gray-100">
              <Pagination pagination={pagination} onPageChange={p => setFilters(prev => ({ ...prev, page: p }))} />
            </div>
          </>
        )}
      </div>

      {/* Update Status Modal */}
      <Modal
        isOpen={!!selectedComplaint}
        onClose={() => setSelectedComplaint(null)}
        title="Update Complaint Status"
      >
        {selectedComplaint && (
          <div className="space-y-4">
            <div>
              <p className="text-xs text-gray-400 mb-0.5">Complaint</p>
              <p className="text-sm font-medium text-gray-800">{selectedComplaint.title}</p>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1.5">Status</label>
              <select
                value={statusForm.status}
                onChange={e => setStatusForm(p => ({ ...p, status: e.target.value }))}
                className="input-field"
              >
                {['Pending', 'In Progress', 'Resolved', 'Rejected'].map(s => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1.5">Admin Note (optional)</label>
              <textarea
                rows={3}
                value={statusForm.adminNote}
                onChange={e => setStatusForm(p => ({ ...p, adminNote: e.target.value }))}
                placeholder="Add a note for the user..."
                className="input-field resize-none"
              />
            </div>
            <div className="flex gap-3 justify-end pt-2">
              <button onClick={() => setSelectedComplaint(null)} className="btn-secondary" disabled={statusLoading}>
                Cancel
              </button>
              <button onClick={handleStatusUpdate} className="btn-primary" disabled={statusLoading}>
                {statusLoading ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          </div>
        )}
      </Modal>

      {/* Delete Confirm */}
      <ConfirmDialog
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        title="Delete Complaint"
        message={`Are you sure you want to delete "${deleteTarget?.title}"? This action cannot be undone.`}
        confirmText="Delete"
        loading={deleteLoading}
      />
    </div>
  );
};

export default AdminComplaints;
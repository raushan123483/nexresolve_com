import React, { useEffect, useState, useCallback } from 'react';
import { userService } from '../../services/userService';
import { useToast } from '../../context/ToastContext';
import { useAuth } from '../../context/AuthContext';
import Pagination from '../../components/common/Pagination';
import Loader from '../../components/common/Loader';
import EmptyState from '../../components/common/EmptyState';
import Modal from '../../components/common/Modal';
import ConfirmDialog from '../../components/common/ConfirmDialog';

const AdminUsers = () => {
  const toast = useToast();
  const { user: currentUser } = useAuth();
  const [users, setUsers] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ search: '', role: '', page: 1 });

  // Edit modal
  const [editTarget, setEditTarget] = useState(null);
  const [editForm, setEditForm] = useState({ name: '', role: '', department: '', phone: '' });
  const [editLoading, setEditLoading] = useState(false);

  // Delete confirm
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const fetchUsers = useCallback(async () => {
    setLoading(true);
    try {
      const params = { page: filters.page, limit: 10 };
      if (filters.search) params.search = filters.search;
      if (filters.role) params.role = filters.role;
      const res = await userService.getAll(params);
      setUsers(res.data.users);
      setPagination(res.data.pagination);
    } catch {
      toast.error('Failed to load users');
    } finally {
      setLoading(false);
    }
  }, [filters]); // eslint-disable-line

  useEffect(() => { fetchUsers(); }, [fetchUsers]);

  const openEdit = (u) => {
    setEditTarget(u);
    setEditForm({ name: u.name, role: u.role, department: u.department || '', phone: u.phone || '' });
  };

  const handleEdit = async () => {
    if (!editForm.name.trim()) { toast.error('Name is required'); return; }
    setEditLoading(true);
    try {
      await userService.update(editTarget._id, editForm);
      toast.success('User updated successfully');
      setEditTarget(null);
      fetchUsers();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Update failed');
    } finally {
      setEditLoading(false);
    }
  };

  const handleDelete = async () => {
    setDeleteLoading(true);
    try {
      await userService.delete(deleteTarget._id);
      toast.success('User deleted');
      setDeleteTarget(null);
      fetchUsers();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Delete failed');
    } finally {
      setDeleteLoading(false);
    }
  };

  return (
    <div className="max-w-5xl space-y-5">
      <div>
        <h1 className="page-title">Manage Users</h1>
        <p className="text-sm text-gray-500 mt-0.5">View and manage all registered users</p>
      </div>

      {/* Filters */}
      <div className="card px-4 py-3.5 flex flex-wrap gap-3 items-center">
        <div className="flex-1 min-w-48">
          <input
            type="text"
            placeholder="Search by name or email..."
            value={filters.search}
            onChange={e => setFilters(p => ({ ...p, search: e.target.value, page: 1 }))}
            className="input-field text-xs py-1.5"
          />
        </div>
        <select
          value={filters.role}
          onChange={e => setFilters(p => ({ ...p, role: e.target.value, page: 1 }))}
          className="input-field text-xs py-1.5 w-auto"
        >
          <option value="">All Roles</option>
          <option value="user">User</option>
          <option value="admin">Admin</option>
        </select>
        {(filters.search || filters.role) && (
          <button onClick={() => setFilters({ search: '', role: '', page: 1 })} className="text-xs text-gray-500 hover:text-gray-800">
            Clear
          </button>
        )}
      </div>

      {/* Table */}
      <div className="card overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center py-16"><Loader /></div>
        ) : users.length === 0 ? (
          <EmptyState title="No users found" description="Try adjusting your search." />
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-100 bg-gray-50/50">
                    <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500">User</th>
                    <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 hidden md:table-cell">Email</th>
                    <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500">Role</th>
                    <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 hidden lg:table-cell">Department</th>
                    <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 hidden lg:table-cell">Joined</th>
                    <th className="px-5 py-3" />
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {users.map(u => (
                    <tr key={u._id} className="hover:bg-gray-50/50 transition-colors">
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-brand-100 flex items-center justify-center text-brand-700 font-semibold text-sm flex-shrink-0">
                            {u.name?.charAt(0)?.toUpperCase()}
                          </div>
                          <span className="font-medium text-gray-800 text-sm">{u.name}</span>
                        </div>
                      </td>
                      <td className="px-5 py-3.5 hidden md:table-cell text-xs text-gray-500">{u.email}</td>
                      <td className="px-5 py-3.5">
                        <span className={`inline-flex items-center px-2 py-0.5 text-xs font-medium rounded-full border ${
                          u.role === 'admin'
                            ? 'bg-purple-50 text-purple-700 border-purple-100'
                            : 'bg-gray-50 text-gray-600 border-gray-200'
                        }`}>
                          {u.role === 'admin' ? 'Admin' : 'User'}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 hidden lg:table-cell text-xs text-gray-500">
                        {u.department || '—'}
                      </td>
                      <td className="px-5 py-3.5 hidden lg:table-cell text-xs text-gray-400">
                        {new Date(u.createdAt).toLocaleDateString()}
                      </td>
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-2 justify-end">
                          <button onClick={() => openEdit(u)} className="text-xs font-medium text-brand-600 hover:underline">
                            Edit
                          </button>
                          {u._id !== currentUser?._id && (
                            <button onClick={() => setDeleteTarget(u)} className="text-xs font-medium text-red-500 hover:underline">
                              Delete
                            </button>
                          )}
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

      {/* Edit User Modal */}
      <Modal isOpen={!!editTarget} onClose={() => setEditTarget(null)} title="Edit User">
        {editTarget && (
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1.5">Name</label>
              <input
                type="text"
                value={editForm.name}
                onChange={e => setEditForm(p => ({ ...p, name: e.target.value }))}
                className="input-field"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1.5">Role</label>
              <select
                value={editForm.role}
                onChange={e => setEditForm(p => ({ ...p, role: e.target.value }))}
                className="input-field"
              >
                <option value="user">User</option>
                <option value="admin">Admin</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1.5">Department</label>
              <input
                type="text"
                value={editForm.department}
                onChange={e => setEditForm(p => ({ ...p, department: e.target.value }))}
                placeholder="e.g. Engineering"
                className="input-field"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1.5">Phone</label>
              <input
                type="text"
                value={editForm.phone}
                onChange={e => setEditForm(p => ({ ...p, phone: e.target.value }))}
                placeholder="+1 (555) 000-0000"
                className="input-field"
              />
            </div>
            <div className="flex gap-3 justify-end pt-2">
              <button onClick={() => setEditTarget(null)} className="btn-secondary" disabled={editLoading}>
                Cancel
              </button>
              <button onClick={handleEdit} className="btn-primary" disabled={editLoading}>
                {editLoading ? 'Saving...' : 'Save Changes'}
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
        title="Delete User"
        message={`Are you sure you want to delete "${deleteTarget?.name}"? All their complaints will also be deleted. This cannot be undone.`}
        confirmText="Delete User"
        loading={deleteLoading}
      />
    </div>
  );
};

export default AdminUsers;
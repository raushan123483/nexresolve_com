import React, { useEffect, useState } from 'react';
import { complaintService } from '../../services/complaintService';
import { useToast } from '../../context/ToastContext';
import Loader from '../../components/common/Loader';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const STATUS_COLORS = {
  Pending: '#f59e0b',
  'In Progress': '#3b82f6',
  Resolved: '#22c55e',
  Rejected: '#ef4444',
};

const PRIORITY_COLORS = {
  Low: '#94a3b8',
  Medium: '#3b82f6',
  High: '#f97316',
  Critical: '#ef4444',
};

// Simple bar chart component
const BarChart = ({ data, colorMap, title, valueKey = 'count', labelKey = '_id' }) => {
  const max = Math.max(...data.map(d => d[valueKey]), 1);
  return (
    <div>
      <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4">{title}</p>
      <div className="space-y-3">
        {data.map((item, i) => {
          const label = item[labelKey];
          const val = item[valueKey];
          const pct = Math.round((val / max) * 100);
          const color = colorMap?.[label] || '#6366f1';
          return (
            <div key={i}>
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-medium text-gray-700">{label}</span>
                <span className="text-xs font-semibold text-gray-900">{val}</span>
              </div>
              <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{ width: `${pct}%`, backgroundColor: color }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// Mini line/bar chart for monthly trend
const MonthlyChart = ({ data }) => {
  if (!data || data.length === 0) return <p className="text-xs text-gray-400">No data yet.</p>;

  const max = Math.max(...data.map(d => d.count), 1);
  const height = 80;

  return (
    <div>
      <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4">Monthly Trend (Last 6 months)</p>
      <div className="flex items-end gap-2 h-20">
        {data.map((d, i) => {
          const barHeight = Math.max(4, Math.round((d.count / max) * height));
          const label = `${MONTHS[(d._id.month - 1)]} ${String(d._id.year).slice(2)}`;
          return (
            <div key={i} className="flex-1 flex flex-col items-center gap-1">
              <span className="text-xs font-semibold text-brand-600">{d.count}</span>
              <div
                className="w-full bg-brand-500 rounded-t-sm transition-all duration-500"
                style={{ height: `${barHeight}px` }}
              />
              <span className="text-xs text-gray-400 mt-1">{label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const Analytics = () => {
  const toast = useToast();
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    complaintService.getAnalytics()
      .then(res => setAnalytics(res.data.analytics))
      .catch(() => toast.error('Failed to load analytics'))
      .finally(() => setLoading(false));
  }, []); // eslint-disable-line

  if (loading) return <div className="flex items-center justify-center h-64"><Loader size="lg" /></div>;
  if (!analytics) return null;

  const { total, statusStats, categoryStats, priorityStats, monthlyStats, recentComplaints } = analytics;

  const resolvedCount = statusStats.find(s => s._id === 'Resolved')?.count || 0;
  const pendingCount = statusStats.find(s => s._id === 'Pending')?.count || 0;
  const resRate = total ? Math.round((resolvedCount / total) * 100) : 0;

  return (
    <div className="max-w-5xl space-y-6">
      <div>
        <h1 className="page-title">Analytics</h1>
        <p className="text-sm text-gray-500 mt-0.5">Insights and statistics on complaint management</p>
      </div>

      {/* KPI row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Complaints', value: total, sub: 'All time' },
          { label: 'Resolution Rate', value: `${resRate}%`, sub: `${resolvedCount} resolved` },
          { label: 'Pending', value: pendingCount, sub: 'Awaiting action' },
          { label: 'Categories', value: categoryStats.length, sub: 'Active categories' },
        ].map((k, i) => (
          <div key={i} className="card p-5">
            <p className="text-2xl font-bold text-gray-900 mb-0.5">{k.value}</p>
            <p className="text-sm font-medium text-gray-600">{k.label}</p>
            <p className="text-xs text-gray-400 mt-0.5">{k.sub}</p>
          </div>
        ))}
      </div>

      {/* Monthly trend */}
      <div className="card p-6">
        <MonthlyChart data={monthlyStats} />
      </div>

      {/* Status + Priority */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="card p-6">
          <BarChart
            title="By Status"
            data={statusStats}
            colorMap={STATUS_COLORS}
          />
        </div>
        <div className="card p-6">
          <BarChart
            title="By Priority"
            data={priorityStats}
            colorMap={PRIORITY_COLORS}
          />
        </div>
      </div>

      {/* Category breakdown */}
      <div className="card p-6">
        <BarChart
          title="By Category"
          data={categoryStats}
        />
      </div>

      {/* Recent complaints table */}
      <div className="card overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-100">
          <h2 className="text-sm font-semibold text-gray-900">Recent Activity</h2>
        </div>
        <div className="divide-y divide-gray-50">
          {recentComplaints.map(c => (
            <div key={c._id} className="flex items-center justify-between px-5 py-3.5">
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2 mb-0.5">
                  <span className="font-mono text-xs text-gray-400">{c.complaintId}</span>
                  <span className="text-xs text-gray-400">·</span>
                  <span className="text-xs text-gray-500">{c.category}</span>
                </div>
                <p className="text-sm font-medium text-gray-800 truncate">{c.title}</p>
                <p className="text-xs text-gray-400 mt-0.5">{c.userId?.name}</p>
              </div>
              <div className="flex flex-col items-end gap-1">
                <span className={`inline-flex items-center px-2 py-0.5 text-xs font-medium rounded-full ${
                  c.status === 'Resolved' ? 'bg-green-50 text-green-700 border border-green-100' :
                  c.status === 'Pending' ? 'bg-yellow-50 text-yellow-700 border border-yellow-100' :
                  c.status === 'In Progress' ? 'bg-blue-50 text-blue-700 border border-blue-100' :
                  'bg-red-50 text-red-700 border border-red-100'
                }`}>
                  {c.status}
                </span>
                <span className="text-xs text-gray-400">{new Date(c.createdAt).toLocaleDateString()}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Analytics;
import React from 'react';

const statusConfig = {
  Pending:     { dot: 'bg-yellow-400', text: 'text-yellow-700', bg: 'bg-yellow-50',  border: 'border-yellow-200' },
  'In Progress':{ dot: 'bg-blue-400',   text: 'text-blue-700',   bg: 'bg-blue-50',    border: 'border-blue-200' },
  Resolved:    { dot: 'bg-green-400',  text: 'text-green-700',  bg: 'bg-green-50',   border: 'border-green-200' },
  Rejected:    { dot: 'bg-red-400',    text: 'text-red-700',    bg: 'bg-red-50',     border: 'border-red-200' },
};

const priorityConfig = {
  Low:      { text: 'text-gray-600',   bg: 'bg-gray-50',    border: 'border-gray-200' },
  Medium:   { text: 'text-blue-600',   bg: 'bg-blue-50',    border: 'border-blue-200' },
  High:     { text: 'text-orange-600', bg: 'bg-orange-50',  border: 'border-orange-200' },
  Critical: { text: 'text-red-600',    bg: 'bg-red-50',     border: 'border-red-200' },
};

export const StatusBadge = ({ status }) => {
  const cfg = statusConfig[status] || statusConfig.Pending;
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 text-xs font-medium rounded-full border ${cfg.bg} ${cfg.text} ${cfg.border}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`} />
      {status}
    </span>
  );
};

export const PriorityBadge = ({ priority }) => {
  const cfg = priorityConfig[priority] || priorityConfig.Medium;
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 text-xs font-medium rounded-full border ${cfg.bg} ${cfg.text} ${cfg.border}`}>
      {priority}
    </span>
  );
};

export default StatusBadge;
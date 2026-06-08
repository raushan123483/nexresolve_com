import React from 'react';

const StatCard = ({ label, value, icon, color = 'brand', sublabel }) => {
  const colorMap = {
    brand:  { bg: 'bg-brand-50',  text: 'text-brand-600',  border: 'border-brand-100' },
    yellow: { bg: 'bg-yellow-50', text: 'text-yellow-600', border: 'border-yellow-100' },
    blue:   { bg: 'bg-blue-50',   text: 'text-blue-600',   border: 'border-blue-100' },
    green:  { bg: 'bg-green-50',  text: 'text-green-600',  border: 'border-green-100' },
    red:    { bg: 'bg-red-50',    text: 'text-red-600',    border: 'border-red-100' },
    gray:   { bg: 'bg-gray-50',   text: 'text-gray-600',   border: 'border-gray-100' },
  };
  const c = colorMap[color] || colorMap.brand;

  return (
    <div className="card p-5 flex items-center gap-4">
      <div className={`w-11 h-11 flex items-center justify-center rounded-xl border ${c.bg} ${c.text} ${c.border} flex-shrink-0`}>
        {icon}
      </div>
      <div>
        <p className="text-2xl font-bold text-gray-900 leading-none mb-0.5">{value}</p>
        <p className="text-sm text-gray-500">{label}</p>
        {sublabel && <p className="text-xs text-gray-400 mt-0.5">{sublabel}</p>}
      </div>
    </div>
  );
};

export default StatCard;
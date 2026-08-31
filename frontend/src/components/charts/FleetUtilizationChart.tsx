import React from 'react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

const mockData = [
  { time: '06:00', active: 12, idle: 36 },
  { time: '09:00', active: 38, idle: 10 },
  { time: '12:00', active: 44, idle: 4 },
  { time: '15:00', active: 42, idle: 6 },
  { time: '18:00', active: 28, idle: 20 },
  { time: '21:00', active: 16, idle: 32 },
];

export const FleetUtilizationChart: React.FC = () => {
  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={mockData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="activeGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#2563eb" stopOpacity={0.4}/>
              <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
          <XAxis dataKey="time" stroke="#94a3b8" fontSize={11} />
          <YAxis stroke="#94a3b8" fontSize={11} />
          <Tooltip />
          <Area type="monotone" dataKey="active" stroke="#2563eb" fillOpacity={1} fill="url(#activeGrad)" name="Active Vehicles" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

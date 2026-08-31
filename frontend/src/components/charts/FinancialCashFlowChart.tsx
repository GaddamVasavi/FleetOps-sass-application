import React from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, Legend } from 'recharts';

const financialData = [
  { month: 'Mar', revenue: 142000, expenses: 78000 },
  { month: 'Apr', revenue: 156000, expenses: 82000 },
  { month: 'May', revenue: 168000, expenses: 85000 },
  { month: 'Jun', revenue: 174000, expenses: 88000 },
  { month: 'Jul', revenue: 181000, expenses: 91000 },
  { month: 'Aug', revenue: 184500, expenses: 92400 },
];

export const FinancialCashFlowChart: React.FC = () => {
  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={financialData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
          <XAxis dataKey="month" stroke="#94a3b8" fontSize={11} />
          <YAxis stroke="#94a3b8" fontSize={11} />
          <Tooltip />
          <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '8px' }} />
          <Bar dataKey="revenue" fill="#2563eb" name="Freight Revenue ($)" radius={[4, 4, 0, 0]} />
          <Bar dataKey="expenses" fill="#f43f5e" name="Operating Expenses ($)" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

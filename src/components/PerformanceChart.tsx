import React from 'react';
import { motion } from 'framer-motion';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  Legend
} from 'recharts';

interface ChartProps {
  type: 'area' | 'bar';
  data: any[];
  title: string;
  subtitle: string;
  delay?: number;
}

const PerformanceChart: React.FC<ChartProps> = ({ type, data, title, subtitle, delay = 0 }) => {
  const chartColors = {
    primary: '#002D62',
    secondary: '#00AEEF',
    tertiary: '#40E0D0'
  };

  return (
    <motion.div 
      className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 h-full"
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.3 + delay * 0.15, duration: 0.5 }}
    >
      <div className="mb-4">
        <h3 className="text-lg font-bold text-gray-800">{title}</h3>
        <p className="text-sm text-gray-500">{subtitle}</p>
      </div>
      
      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          {type === 'area' ? (
            <AreaChart
              data={data}
              margin={{ top: 5, right: 20, left: 0, bottom: 5 }}
            >
              <defs>
                <linearGradient id="colorPrimary" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={chartColors.primary} stopOpacity={0.8}/>
                  <stop offset="95%" stopColor={chartColors.primary} stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorSecondary" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={chartColors.secondary} stopOpacity={0.8}/>
                  <stop offset="95%" stopColor={chartColors.secondary} stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
              <XAxis dataKey="name" stroke="#999" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="#999" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#fff', 
                  border: '1px solid #f0f0f0',
                  borderRadius: '8px',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.15)'
                }}
              />
              <Area 
                type="monotone" 
                dataKey="closers" 
                stroke={chartColors.primary} 
                fillOpacity={1} 
                fill="url(#colorPrimary)" 
                activeDot={{ r: 6 }}
                strokeWidth={2}
              />
              <Area 
                type="monotone" 
                dataKey="setters" 
                stroke={chartColors.secondary} 
                fillOpacity={1} 
                fill="url(#colorSecondary)"
                activeDot={{ r: 6 }}
                strokeWidth={2}
              />
            </AreaChart>
          ) : (
            <BarChart
              data={data}
              margin={{ top: 5, right: 20, left: 0, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
              <XAxis dataKey="name" stroke="#999" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="#999" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#fff', 
                  border: '1px solid #f0f0f0',
                  borderRadius: '8px',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.15)'
                }}
              />
              <Legend iconType="circle" iconSize={8} />
              <Bar dataKey="closers" name="Closers" fill={chartColors.primary} radius={[5, 5, 0, 0]} />
              <Bar dataKey="setters" name="Setters" fill={chartColors.secondary} radius={[5, 5, 0, 0]} />
            </BarChart>
          )}
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
};

export default PerformanceChart;

import React from 'react';
import { motion } from 'framer-motion';

interface StatCardProps {
  title: string;
  value: string;
  icon: React.ReactNode;
  color: string;
  change?: { value: number; positive: boolean };
  delay?: number;
}

const StatCard: React.FC<StatCardProps> = ({ 
  title, 
  value, 
  icon, 
  color, 
  change, 
  delay = 0 
}) => {
  return (
    <motion.div 
      className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 h-full"
      whileHover={{ y: -5, boxShadow: "0 10px 20px rgba(0,0,0,0.1)" }}
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.2 + delay * 0.1, duration: 0.5 }}
    >
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-sm font-medium text-gray-500 mb-1">{title}</h3>
          <h2 className="text-2xl font-bold">{value}</h2>
          {change && (
            <p className={`text-xs mt-2 ${change.positive ? 'text-green-500' : 'text-red-500'}`}>
              {change.positive ? '+' : ''}{change.value}% 
              <span className="ml-1 text-gray-500">vs mois dernier</span>
            </p>
          )}
        </div>
        <div 
          className={`rounded-full p-2 flex items-center justify-center ${color}`}
        >
          {icon}
        </div>
      </div>
    </motion.div>
  );
};

export default StatCard;

import React from 'react';
import { motion } from 'framer-motion';
import { RiArrowRightLine, RiCheckboxCircleFill, RiCloseCircleFill, RiTimeLine } from 'react-icons/ri';

interface Prospect {
  id: string;
  name: string;
  email: string;
  phone: string;
  status: 'contacted' | 'pending' | 'converted';
  date: string;
  avatar?: string;
}

interface RecentProspectsProps {
  prospects: Prospect[];
  delay?: number;
}

const statusIcons = {
  contacted: <RiTimeLine className="text-blue-500" />,
  pending: <RiTimeLine className="text-orange-500" />,
  converted: <RiCheckboxCircleFill className="text-green-500" />
};

const statusLabels = {
  contacted: 'Contacté',
  pending: 'En attente',
  converted: 'Converti'
};

const RecentProspects: React.FC<RecentProspectsProps> = ({ prospects, delay = 0 }) => {
  return (
    <motion.div 
      className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 h-full"
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.4 + delay * 0.1, duration: 0.5 }}
    >
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-bold text-gray-800">Prospects Récents</h3>
        <button className="text-sm text-blue-600 flex items-center hover:underline">
          Voir tout <RiArrowRightLine className="ml-1" />
        </button>
      </div>
      
      <div className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                <th className="pb-2">Prospect</th>
                <th className="pb-2 hidden sm:table-cell">Contact</th>
                <th className="pb-2">Statut</th>
                <th className="pb-2 hidden md:table-cell">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {prospects.map((prospect, index) => (
                <motion.tr 
                  key={prospect.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + (index * 0.1) + delay * 0.1 }}
                  className="hover:bg-gray-50 cursor-pointer transition-colors"
                >
                  <td className="py-3">
                    <div className="flex items-center">
                      <div className="h-8 w-8 rounded-full bg-[#002D62] text-white flex items-center justify-center mr-3 text-sm">
                        {prospect.avatar || prospect.name.charAt(0)}
                      </div>
                      <div>
                        <div className="font-medium text-gray-900">{prospect.name}</div>
                        <div className="text-xs text-gray-500 md:hidden">{prospect.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 hidden sm:table-cell">
                    <div className="text-sm text-gray-900">{prospect.email}</div>
                    <div className="text-xs text-gray-500">{prospect.phone}</div>
                  </td>
                  <td className="py-3">
                    <div className="flex items-center">
                      {statusIcons[prospect.status]}
                      <span className="ml-1.5 text-sm">{statusLabels[prospect.status]}</span>
                    </div>
                  </td>
                  <td className="py-3 hidden md:table-cell text-sm text-gray-500">
                    {prospect.date}
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
};

export default RecentProspects;

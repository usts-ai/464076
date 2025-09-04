import React from 'react';
import { motion } from 'framer-motion';
import { RiArrowRightLine, RiMedalLine } from 'react-icons/ri';

interface TeamMember {
  id: string;
  name: string;
  role: string;
  calls: number;
  conversion: number;
  revenue: string;
  avatar?: string;
}

interface TeamPerformanceProps {
  members: TeamMember[];
  delay?: number;
}

const TeamPerformance: React.FC<TeamPerformanceProps> = ({ members, delay = 0 }) => {
  return (
    <motion.div 
      className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 h-full"
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.6 + delay * 0.1, duration: 0.5 }}
    >
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-bold text-gray-800">Performance de l'Équipe</h3>
        <button className="text-sm text-blue-600 flex items-center hover:underline">
          Voir tout <RiArrowRightLine className="ml-1" />
        </button>
      </div>
      
      <div className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                <th className="pb-3">Agent</th>
                <th className="pb-3 text-center">Appels</th>
                <th className="pb-3 text-center">Conv.</th>
                <th className="pb-3 text-right">Revenue</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {members.map((member, index) => (
                <motion.tr 
                  key={member.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 + (index * 0.1) + delay * 0.1 }}
                  className="hover:bg-gray-50 cursor-pointer transition-colors"
                >
                  <td className="py-3">
                    <div className="flex items-center">
                      <div className="h-8 w-8 rounded-full bg-gray-200 overflow-hidden mr-3">
                        {member.avatar ? (
                          <img src={member.avatar} alt={member.name} className="h-full w-full object-cover" />
                        ) : (
                          <div className="h-full w-full bg-[#002D62] text-white flex items-center justify-center text-sm">
                            {member.name.charAt(0)}
                          </div>
                        )}
                      </div>
                      <div>
                        <div className="font-medium text-gray-900 flex items-center">
                          {member.name}
                          {index === 0 && (
                            <RiMedalLine className="ml-1 text-yellow-500" />
                          )}
                        </div>
                        <div className="text-xs text-gray-500">{member.role}</div>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 text-center">
                    <div className="font-medium">{member.calls}</div>
                  </td>
                  <td className="py-3 text-center">
                    <div className="inline-block px-2 py-1 rounded-full bg-blue-100 text-blue-800 font-medium text-xs">
                      {member.conversion}%
                    </div>
                  </td>
                  <td className="py-3 text-right font-medium">
                    {member.revenue}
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

export default TeamPerformance;

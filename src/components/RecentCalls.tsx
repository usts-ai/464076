import React from 'react';
import { motion } from 'framer-motion';
import { RiArrowRightLine, RiPhoneLine, RiVideoLine, RiTimeLine } from 'react-icons/ri';

interface Call {
  id: string;
  client: string;
  type: 'audio' | 'video';
  duration: string;
  date: string;
  agent: string;
  status: 'completed' | 'missed' | 'scheduled';
}

interface RecentCallsProps {
  calls: Call[];
  delay?: number;
}

const callTypeIcons = {
  audio: <RiPhoneLine className="text-blue-600" />,
  video: <RiVideoLine className="text-green-600" />
};

const statusColors = {
  completed: 'bg-green-100 text-green-800',
  missed: 'bg-red-100 text-red-800',
  scheduled: 'bg-yellow-100 text-yellow-800'
};

const statusLabels = {
  completed: 'Terminé',
  missed: 'Manqué',
  scheduled: 'Planifié'
};

const RecentCalls: React.FC<RecentCallsProps> = ({ calls, delay = 0 }) => {
  return (
    <motion.div 
      className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 h-full"
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.5 + delay * 0.1, duration: 0.5 }}
    >
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-bold text-gray-800">Appels Récents</h3>
        <button className="text-sm text-blue-600 flex items-center hover:underline">
          Voir tout <RiArrowRightLine className="ml-1" />
        </button>
      </div>
      
      <div className="space-y-3">
        {calls.map((call, index) => (
          <motion.div 
            key={call.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 + (index * 0.1) + delay * 0.1 }}
            className="p-3 border border-gray-100 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer flex items-center justify-between"
          >
            <div className="flex items-center space-x-4">
              <div className="w-9 h-9 rounded-full bg-blue-100 flex items-center justify-center">
                {callTypeIcons[call.type]}
              </div>
              <div>
                <h4 className="font-medium text-gray-900">{call.client}</h4>
                <div className="flex items-center text-xs text-gray-500 mt-0.5">
                  <RiTimeLine className="mr-1" /> {call.duration} • {call.date}
                </div>
              </div>
            </div>
            <div>
              <span className={`text-xs px-2 py-1 rounded-full font-medium ${statusColors[call.status]}`}>
                {statusLabels[call.status]}
              </span>
              <div className="text-xs text-gray-500 mt-1 text-right">{call.agent}</div>
            </div>
          </motion.div>
        ))}
      </div>

      <button className="mt-4 w-full text-center text-sm text-blue-600 hover:text-blue-800 transition-colors">
        Charger plus d'appels
      </button>
    </motion.div>
  );
};

export default RecentCalls;

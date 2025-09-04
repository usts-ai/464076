import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  RiDashboardLine, 
  RiContactsLine, 
  RiPhoneLine, 
  RiSettings4Line, 
  RiTeamLine,
  RiMenuFoldLine,
  RiMenuUnfoldLine
} from 'react-icons/ri';

interface SidebarProps {
  collapsed: boolean;
  setCollapsed: React.Dispatch<React.SetStateAction<boolean>>;
}

const Sidebar: React.FC<SidebarProps> = ({ collapsed, setCollapsed }) => {
  const menuItems = [
    { icon: <RiDashboardLine />, text: 'Tableau de bord', active: true },
    { icon: <RiContactsLine />, text: 'Prospects', active: false },
    { icon: <RiPhoneLine />, text: 'Appels', active: false },
    { icon: <RiTeamLine />, text: 'Équipe', active: false },
    { icon: <RiSettings4Line />, text: 'Paramètres', active: false },
  ];

  return (
    <motion.div 
      className={`bg-[#002D62] text-white h-screen ${collapsed ? 'w-16' : 'w-64'} transition-width duration-300 ease-in-out flex flex-col relative`}
      initial={{ x: -50, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex items-center p-4 justify-between">
        {!collapsed && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-xl font-bold"
          >
            CRM Pro
          </motion.div>
        )}
        <button 
          onClick={() => setCollapsed(!collapsed)} 
          className="p-1 rounded-md hover:bg-blue-800 transition-colors"
        >
          {collapsed ? <RiMenuUnfoldLine size={20} /> : <RiMenuFoldLine size={20} />}
        </button>
      </div>

      <div className="mt-8">
        {menuItems.map((item, index) => (
          <motion.div
            key={index}
            className={`flex items-center p-4 ${item.active ? 'bg-blue-800' : 'hover:bg-blue-800'} cursor-pointer transition-colors my-1`}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 * index }}
          >
            <div className="text-xl">{item.icon}</div>
            {!collapsed && (
              <motion.span 
                className="ml-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 + 0.05 * index }}
              >
                {item.text}
              </motion.span>
            )}
          </motion.div>
        ))}
      </div>

      <div className="mt-auto mb-4 px-4">
        {!collapsed && (
          <motion.div
            className="bg-blue-800 p-3 rounded-lg text-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <p className="font-bold">Version Pro</p>
            <p className="text-xs opacity-75">Expire le 30/10/2025</p>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};

export default Sidebar;

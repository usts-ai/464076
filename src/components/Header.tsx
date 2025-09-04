import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { RiNotification3Line, RiSearchLine, RiUserLine } from 'react-icons/ri';

const Header: React.FC = () => {
  const [searchFocused, setSearchFocused] = useState(false);

  return (
    <motion.header 
      className="bg-white shadow-sm px-4 py-3 flex justify-between items-center"
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex items-center">
        <h1 className="text-xl font-bold text-[#002D62] hidden sm:block">Tableau de bord</h1>
        <span className="text-xs font-medium bg-blue-100 text-blue-800 px-2 py-1 rounded-full ml-3 hidden sm:block">
          {new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
        </span>
      </div>

      <div className="flex items-center">
        <motion.div 
          className={`relative mr-4 ${searchFocused ? 'sm:w-72' : 'sm:w-48'} transition-all duration-300`}
          initial={{ opacity: 0, width: 0 }}
          animate={{ opacity: 1, width: 'auto' }}
          transition={{ delay: 0.3 }}
        >
          <input
            type="text"
            placeholder="Rechercher..."
            className="w-full p-2 pl-8 rounded-full border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-400 text-sm"
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
          />
          <RiSearchLine className="absolute left-2.5 top-3 text-gray-400" />
        </motion.div>

        <motion.div 
          className="relative mx-4"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <RiNotification3Line className="text-xl text-gray-600 cursor-pointer" />
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">
            3
          </span>
        </motion.div>

        <motion.div 
          className="flex items-center cursor-pointer"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center mr-2">
            <RiUserLine className="text-[#002D62]" />
          </div>
          <span className="text-sm font-medium text-gray-700 hidden sm:block">Thomas Dubois</span>
        </motion.div>
      </div>
    </motion.header>
  );
};

export default Header;

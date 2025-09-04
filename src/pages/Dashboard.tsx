import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import StatCard from '../components/StatCard';
import PerformanceChart from '../components/PerformanceChart';
import RecentProspects from '../components/RecentProspects';
import RecentCalls from '../components/RecentCalls';
import TeamPerformance from '../components/TeamPerformance';
import { 
  RiTeamLine, 
  RiPhoneLine, 
  RiContactsLine, 
  RiExchangeDollarLine 
} from 'react-icons/ri';
import { 
  performanceData, 
  conversionData, 
  recentProspects as mockRecentProspects, 
  recentCalls as mockRecentCalls, 
  teamPerformance 
} from '../data/mockData';

const Dashboard: React.FC = () => {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        
        <main className="flex-1 overflow-y-auto p-4">
          <div className="max-w-7xl mx-auto">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-5">
              <StatCard 
                title="Total Prospects" 
                value="1,284" 
                icon={<RiContactsLine className="text-white text-lg" />} 
                color="bg-blue-600"
                change={{ value: 12.5, positive: true }}
                delay={0}
              />
              <StatCard 
                title="Appels Effectués" 
                value="478" 
                icon={<RiPhoneLine className="text-white text-lg" />} 
                color="bg-green-600"
                change={{ value: 8.2, positive: true }}
                delay={1}
              />
              <StatCard 
                title="Membres d'Équipe" 
                value="12" 
                icon={<RiTeamLine className="text-white text-lg" />} 
                color="bg-purple-600"
                delay={2}
              />
              <StatCard 
                title="Revenu Généré" 
                value="96 500 €" 
                icon={<RiExchangeDollarLine className="text-white text-lg" />} 
                color="bg-amber-500"
                change={{ value: 15.3, positive: true }}
                delay={3}
              />
            </div>
            
            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-5">
              <PerformanceChart 
                type="area" 
                data={performanceData} 
                title="Performance Mensuelle" 
                subtitle="Nombre d'appels par mois" 
                delay={0}
              />
              <PerformanceChart 
                type="bar" 
                data={conversionData} 
                title="Taux de Conversion Hebdomadaire" 
                subtitle="Pourcentage de conversion par jour" 
                delay={1}
              />
            </div>
            
            {/* Tables */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-5">
              <RecentProspects prospects={mockRecentProspects as any} delay={0} />
              <RecentCalls calls={mockRecentCalls as any} delay={1} />
            </div>
            
            {/* Team Performance */}
            <div className="mb-5">
              <TeamPerformance members={teamPerformance} delay={0} />
            </div>
            
            {/* Footer */}
            <motion.footer
              className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 text-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 0.5 }}
            >
              <div className="flex flex-col md:flex-row items-center justify-between">
                <div className="text-sm text-gray-500 mb-3 md:mb-0">
                  © 2025 CRM Pro | Développé pour les équipes de closers et setters
                </div>
                <div className="flex items-center space-x-3">
                  <a href="#" className="text-gray-600 hover:text-blue-600 transition-colors">Conditions d'utilisation</a>
                  <span className="text-gray-300">|</span>
                  <a href="#" className="text-gray-600 hover:text-blue-600 transition-colors">Politique de confidentialité</a>
                  <span className="text-gray-300">|</span>
                  <a href="#" className="text-gray-600 hover:text-blue-600 transition-colors">Support</a>
                </div>
              </div>
            </motion.footer>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;

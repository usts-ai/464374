import React from 'react';
import { motion } from 'framer-motion';

interface ProgressCardProps {
  title: string;
  current: number;
  target: number;
  unit: string;
  color: string;
  icon: React.ReactNode;
}

const ProgressCard: React.FC<ProgressCardProps> = ({ 
  title, 
  current, 
  target, 
  unit, 
  color, 
  icon 
}) => {
  const percentage = Math.min(Math.round((current / target) * 100), 100);
  
  return (
    <motion.div 
      className="bg-white rounded-2xl shadow-lg p-6 relative overflow-hidden"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      whileHover={{ y: -5, boxShadow: '0 25px 50px -12px rgba(0, 123, 255, 0.25)' }}
    >
      <div className={`absolute top-0 right-0 w-20 h-20 rounded-bl-3xl ${color} flex items-center justify-center text-white`}>
        <div className="text-2xl">{icon}</div>
      </div>
      
      <h3 className="text-lg font-semibold text-gray-700">{title}</h3>
      <div className="mt-6 mb-2">
        <div className="flex justify-between items-center">
          <div className="text-3xl font-bold text-gray-800">{current}{unit}</div>
          <div className="text-gray-400 text-sm">sur {target}{unit}</div>
        </div>
      </div>
      
      <div className="w-full h-2 bg-gray-100 rounded-full mt-2">
        <motion.div 
          className={`h-full rounded-full ${color}`}
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 1, delay: 0.3 }}
        />
      </div>
      
      <div className="text-right mt-1 text-sm text-gray-500">
        {percentage}% accompli
      </div>
    </motion.div>
  );
};

export default ProgressCard;

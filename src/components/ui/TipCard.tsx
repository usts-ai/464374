import React from 'react';
import { motion } from 'framer-motion';

interface TipCardProps {
  tip: string;
  index: number;
}

const TipCard: React.FC<TipCardProps> = ({ tip, index }) => {
  return (
    <motion.div 
      className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl p-6 text-white relative overflow-hidden"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.1 * index }}
      viewport={{ once: true }}
      whileHover={{ 
        y: -5,
        boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)'
      }}
    >
      <div className="absolute -right-10 -top-10 w-40 h-40 bg-blue-400 rounded-full opacity-20"></div>
      <div className="absolute -left-10 -bottom-10 w-40 h-40 bg-blue-700 rounded-full opacity-20"></div>
      
      <div className="relative z-10">
        <div className="text-xl font-bold mb-2">Le saviez-vous ?</div>
        <p className="text-blue-100">{tip}</p>
      </div>
      
      <div className="absolute bottom-4 right-4">
        <motion.div 
          className="flex items-center justify-center w-10 h-10 bg-white bg-opacity-20 rounded-full"
          animate={{ 
            scale: [1, 1.1, 1], 
            rotate: [0, 5, 0, -5, 0]
          }}
          transition={{ 
            duration: 3,
            repeat: Infinity,
            repeatType: "loop",
            ease: "easeInOut"
          }}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
          </svg>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default TipCard;

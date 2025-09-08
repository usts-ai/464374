import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaBell, FaUserCircle, FaSearch } from 'react-icons/fa';
import { mockUser, mockNotifications } from '../../data/mockData';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const unreadCount = mockNotifications.filter(n => !n.read).length;
  
  return (
    <motion.header 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-[#007BFF] shadow-lg' : 'bg-transparent'}`}
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <motion.div 
            className="flex items-center"
            whileHover={{ scale: 1.05 }}
          >
            <motion.div 
              className="text-white font-bold text-2xl"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              KetoTrack
            </motion.div>
          </motion.div>
          
          <div className="flex items-center space-x-6">
            <div className="hidden md:block relative">
              <input 
                type="text" 
                placeholder="Rechercher..." 
                className="pl-10 pr-4 py-2 rounded-full bg-white bg-opacity-20 text-white placeholder-white placeholder-opacity-70 focus:outline-none focus:ring-2 focus:ring-white"
              />
              <FaSearch className="absolute left-3 top-3 text-white" />
            </div>
            
            <div className="relative">
              <motion.button 
                className="text-white relative"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowNotifications(!showNotifications)}
              >
                <FaBell className="text-2xl" />
                {unreadCount > 0 && (
                  <motion.span 
                    className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 500, damping: 15 }}
                  >
                    {unreadCount}
                  </motion.span>
                )}
              </motion.button>
              
              {showNotifications && (
                <motion.div 
                  className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-xl overflow-hidden z-50"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="p-4 bg-gradient-to-r from-blue-500 to-blue-600 text-white font-bold">
                    Notifications
                  </div>
                  <div className="max-h-96 overflow-y-auto">
                    {mockNotifications.length > 0 ? (
                      mockNotifications.map(notification => (
                        <div 
                          key={notification.id} 
                          className={`p-4 border-b hover:bg-blue-50 transition-colors duration-200 ${notification.read ? '' : 'bg-blue-50'}`}
                        >
                          <div className="font-semibold">{notification.title}</div>
                          <div className="text-sm text-gray-600">{notification.message}</div>
                          <div className="text-xs text-gray-400 mt-1">
                            {new Date(notification.date).toLocaleString('fr-FR')}
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="p-4 text-center text-gray-500">
                        Aucune notification
                      </div>
                    )}
                  </div>
                </motion.div>
              )}
            </div>
            
            <motion.div 
              className="flex items-center space-x-2 cursor-pointer"
              whileHover={{ scale: 1.05 }}
            >
              {mockUser.avatar ? (
                <img 
                  src={mockUser.avatar} 
                  alt="Avatar" 
                  className="w-10 h-10 rounded-full object-cover border-2 border-white"
                />
              ) : (
                <FaUserCircle className="text-3xl text-white" />
              )}
              <span className="hidden md:block text-white font-medium">{mockUser.name}</span>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.header>
  );
};

export default Header;

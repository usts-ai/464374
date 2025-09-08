import React from 'react';
import { motion } from 'framer-motion';
import { FaFacebook, FaTwitter, FaInstagram, FaYoutube, FaHeart } from 'react-icons/fa';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gradient-to-r from-blue-800 to-blue-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h3 className="text-xl font-bold mb-4">KetoTrack</h3>
            <p className="text-blue-200 mb-4">
              Votre compagnon pour réussir votre parcours keto et atteindre vos objectifs de santé.
            </p>
            <div className="flex space-x-4 mt-6">
              <motion.a 
                href="#" 
                className="w-10 h-10 rounded-full bg-white bg-opacity-20 flex items-center justify-center hover:bg-opacity-30 transition-all"
                whileHover={{ scale: 1.1, backgroundColor: '#1877F2' }}
                whileTap={{ scale: 0.9 }}
              >
                <FaFacebook />
              </motion.a>
              <motion.a 
                href="#" 
                className="w-10 h-10 rounded-full bg-white bg-opacity-20 flex items-center justify-center hover:bg-opacity-30 transition-all"
                whileHover={{ scale: 1.1, backgroundColor: '#1DA1F2' }}
                whileTap={{ scale: 0.9 }}
              >
                <FaTwitter />
              </motion.a>
              <motion.a 
                href="#" 
                className="w-10 h-10 rounded-full bg-white bg-opacity-20 flex items-center justify-center hover:bg-opacity-30 transition-all"
                whileHover={{ scale: 1.1, backgroundColor: '#C13584' }}
                whileTap={{ scale: 0.9 }}
              >
                <FaInstagram />
              </motion.a>
              <motion.a 
                href="#" 
                className="w-10 h-10 rounded-full bg-white bg-opacity-20 flex items-center justify-center hover:bg-opacity-30 transition-all"
                whileHover={{ scale: 1.1, backgroundColor: '#FF0000' }}
                whileTap={{ scale: 0.9 }}
              >
                <FaYoutube />
              </motion.a>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="text-xl font-bold mb-4">Liens rapides</h3>
            <ul className="space-y-2">
              {['Accueil', 'Journal alimentaire', 'Recettes keto', 'Communauté', 'Suivi de progression', 'Blog'].map((item, index) => (
                <li key={index}>
                  <motion.a 
                    href="#" 
                    className="text-blue-200 hover:text-white transition-colors flex items-center"
                    whileHover={{ x: 5 }}
                  >
                    <span className="inline-block w-1 h-1 bg-blue-400 rounded-full mr-2"></span>
                    {item}
                  </motion.a>
                </li>
              ))}
            </ul>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <h3 className="text-xl font-bold mb-4">Newsletter</h3>
            <p className="text-blue-200 mb-4">
              Inscrivez-vous à notre newsletter pour recevoir des conseils keto, des recettes et des astuces de motivation.
            </p>
            <form className="mt-4">
              <div className="flex flex-col sm:flex-row gap-2">
                <input 
                  type="email" 
                  placeholder="Votre email" 
                  className="px-4 py-3 rounded-lg bg-white bg-opacity-10 text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-400 flex-grow"
                />
                <motion.button 
                  type="submit" 
                  className="px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white font-medium rounded-lg transition-colors"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                >
                  S'inscrire
                </motion.button>
              </div>
            </form>
          </motion.div>
        </div>
        
        <motion.div 
          className="mt-10 pt-6 border-t border-blue-700 text-center text-blue-300 text-sm"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          viewport={{ once: true }}
        >
          <p className="flex items-center justify-center">
            © 2025 KetoTrack. Tous droits réservés. Fait avec 
            <motion.span 
              className="text-red-400 mx-1"
              animate={{ 
                scale: [1, 1.2, 1],
                rotate: [0, 0, 0]
              }}
              transition={{ 
                duration: 1.5, 
                repeat: Infinity,
                repeatType: "loop"
              }}
            >
              <FaHeart />
            </motion.span> 
            en France
          </p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;

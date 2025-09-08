import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaWeight, FaFire, FaWater, FaTrophy } from 'react-icons/fa';

import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import ProgressCard from '../components/ui/ProgressCard';
import MacroChart from '../components/ui/MacroChart';
import WeightChart from '../components/ui/WeightChart';
import FoodCard from '../components/ui/FoodCard';
import TipCard from '../components/ui/TipCard';

import { mockUser, mockFoodItems, mockProgress, mockTips, mockDailyMacros } from '../data/mockData';

const Dashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('journal');
  
  // Données pour le graphique des macros
  const macroData = [
    {
      label: 'Protéines',
      value: mockDailyMacros[mockDailyMacros.length - 1].proteins,
      target: mockUser.macroGoals.proteins,
      color: '#60a5fa'
    },
    {
      label: 'Graisses',
      value: mockDailyMacros[mockDailyMacros.length - 1].fats,
      target: mockUser.macroGoals.fats,
      color: '#f97316'
    },
    {
      label: 'Glucides',
      value: mockDailyMacros[mockDailyMacros.length - 1].carbs,
      target: mockUser.macroGoals.carbs,
      color: '#a855f7'
    }
  ];
  
  // Animation variants pour les transitions entre les tabs
  const tabContentVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.5,
        when: "beforeChildren",
        staggerChildren: 0.1
      }
    }
  };
  
  return (
    <div className="min-h-screen bg-blue-50 flex flex-col">
      <Header />
      
      <main className="flex-grow pt-24 pb-12 px-4">
        <div className="container mx-auto max-w-7xl">
          {/* Section de bienvenue */}
          <motion.section 
            className="relative overflow-hidden bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-3xl p-6 md:p-10 mb-8"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="absolute top-0 right-0 w-96 h-96 bg-white opacity-10 rounded-full -translate-y-1/3 translate-x-1/3"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-800 opacity-20 rounded-full translate-y-1/3 -translate-x-1/3"></div>
            
            <div className="relative z-10">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
                <div>
                  <motion.h1 
                    className="text-3xl font-bold mb-2"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.5 }}
                  >
                    Bonjour, {mockUser.name}
                  </motion.h1>
                  <motion.p 
                    className="text-blue-100"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3, duration: 0.5 }}
                  >
                    Vous êtes sur une série de {mockUser.currentStreak} jours ! Continuez comme ça.
                  </motion.p>
                </div>
                
                <motion.div 
                  className="flex items-center bg-white bg-opacity-20 rounded-xl px-4 py-2 mt-4 md:mt-0"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.4, duration: 0.5 }}
                >
                  <div className="mr-3">
                    <div className="text-xs text-blue-100">Poids actuel</div>
                    <div className="text-xl font-bold">{mockUser.currentWeight} kg</div>
                  </div>
                  <div className="flex items-center justify-center w-10 h-10 bg-white rounded-full text-blue-500">
                    <FaWeight />
                  </div>
                </motion.div>
              </div>
              
              <motion.div 
                className="mt-6 bg-white bg-opacity-10 rounded-xl p-4"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.5 }}
              >
                <div className="flex flex-wrap items-center">
                  <div className="w-full md:w-auto mr-6 mb-4 md:mb-0">
                    <div className="text-sm text-blue-100">Objectif de poids</div>
                    <div className="text-xl font-bold">{mockUser.targetWeight} kg</div>
                  </div>
                  
                  <div className="flex-grow mr-4">
                    <div className="h-2 w-full bg-white bg-opacity-20 rounded-full">
                      <motion.div 
                        className="h-full bg-white rounded-full"
                        initial={{ width: '0%' }}
                        animate={{ 
                          width: `${Math.min(100, Math.max(0, ((mockUser.startWeight - mockUser.currentWeight) / (mockUser.startWeight - mockUser.targetWeight)) * 100))}%` 
                        }}
                        transition={{ delay: 0.7, duration: 1 }}
                      />
                    </div>
                  </div>
                  
                  <div className="text-sm font-medium">
                    {Math.round(((mockUser.startWeight - mockUser.currentWeight) / (mockUser.startWeight - mockUser.targetWeight)) * 100)}% atteint
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.section>
          
          {/* Cartes de progrès */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <ProgressCard 
              title="Calories aujourd'hui"
              current={mockDailyMacros[mockDailyMacros.length - 1].calories}
              target={mockUser.dailyCalorieGoal}
              unit="kcal"
              color="bg-orange-500"
              icon={<FaFire />}
            />
            
            <ProgressCard 
              title="Eau bue"
              current={mockUser.dailyWaterCurrent}
              target={mockUser.dailyWaterGoal}
              unit=" verres"
              color="bg-blue-500"
              icon={<FaWater />}
            />
            
            <ProgressCard 
              title="Perte de poids"
              current={Math.round((mockUser.startWeight - mockUser.currentWeight) * 10) / 10}
              target={mockUser.startWeight - mockUser.targetWeight}
              unit="kg"
              color="bg-green-500"
              icon={<FaWeight />}
            />
            
            <ProgressCard 
              title="Jours en cétose"
              current={mockProgress.filter(p => p.ketosis).length}
              target={mockProgress.length}
              unit=""
              color="bg-purple-500"
              icon={<FaTrophy />}
            />
          </div>
          
          {/* Section de graphiques */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            <WeightChart data={mockProgress} />
            <MacroChart data={macroData} />
          </div>
          
          {/* Tabs pour les sections Journal, Aliments, Conseils */}
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden mb-8">
            <div className="flex border-b">
              {['journal', 'aliments', 'conseils'].map((tab) => (
                <button 
                  key={tab}
                  className={`px-6 py-4 text-base font-medium transition-colors flex-grow sm:flex-grow-0 ${
                    activeTab === tab 
                      ? 'text-blue-600 border-b-2 border-blue-600' 
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                  onClick={() => setActiveTab(tab)}
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
              ))}
            </div>
            
            <div className="p-6">
              {activeTab === 'journal' && (
                <motion.div 
                  variants={tabContentVariants}
                  initial="hidden"
                  animate="visible"
                  key="journal"
                >
                  <h3 className="text-lg font-semibold text-gray-700 mb-4">Journal alimentaire d'aujourd'hui</h3>
                  
                  <div className="space-y-4">
                    {['breakfast', 'lunch', 'dinner', 'snack'].map((mealType) => (
                      <motion.div 
                        key={mealType} 
                        className="border rounded-lg overflow-hidden"
                        variants={{
                          hidden: { opacity: 0, y: 10 },
                          visible: { opacity: 1, y: 0 }
                        }}
                      >
                        <div className="bg-blue-50 px-4 py-3 flex justify-between items-center">
                          <h4 className="font-medium text-gray-700">
                            {mealType === 'breakfast' && 'Petit-déjeuner'}
                            {mealType === 'lunch' && 'Déjeuner'}
                            {mealType === 'dinner' && 'Dîner'}
                            {mealType === 'snack' && 'Collation'}
                          </h4>
                          <motion.button 
                            className="text-blue-500 flex items-center text-sm"
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.98 }}
                          >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" viewBox="0 0 20 20" fill="currentColor">
                              <path fillRule="evenodd" d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" clipRule="evenodd" />
                            </svg>
                            Ajouter
                          </motion.button>
                        </div>
                        
                        <div className="p-4">
                          {mockFoodItems.filter(item => item.category === mealType).map((food) => (
                            <div key={food.id} className="flex items-center justify-between py-2 border-b last:border-b-0">
                              <div className="flex items-center">
                                <img 
                                  src={food.image} 
                                  alt={food.name} 
                                  className="w-12 h-12 rounded object-cover mr-4"
                                />
                                <div>
                                  <div className="font-medium text-gray-800">{food.name}</div>
                                  <div className="text-sm text-gray-500">
                                    P: {food.proteins}g | G: {food.fats}g | G: {food.carbs}g
                                  </div>
                                </div>
                              </div>
                              <div className="text-gray-700 font-medium">{food.calories} kcal</div>
                            </div>
                          ))}
                          
                          {mockFoodItems.filter(item => item.category === mealType).length === 0 && (
                            <div className="text-center py-6 text-gray-500">
                              Aucun aliment ajouté pour ce repas
                            </div>
                          )}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}
              
              {activeTab === 'aliments' && (
                <motion.div 
                  variants={tabContentVariants}
                  initial="hidden"
                  animate="visible"
                  key="aliments"
                >
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="text-lg font-semibold text-gray-700">Aliments recommandés keto</h3>
                    <div className="relative">
                      <input 
                        type="text" 
                        placeholder="Rechercher un aliment" 
                        className="pl-10 pr-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 absolute left-3 top-2.5 text-gray-400" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
                      </svg>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {mockFoodItems.map((food, index) => (
                      <motion.div 
                        key={food.id}
                        variants={{
                          hidden: { opacity: 0, y: 10 },
                          visible: { opacity: 1, y: 0 }
                        }}
                      >
                        <FoodCard food={food} />
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}
              
              {activeTab === 'conseils' && (
                <motion.div 
                  variants={tabContentVariants}
                  initial="hidden"
                  animate="visible"
                  key="conseils"
                >
                  <div className="mb-6">
                    <h3 className="text-lg font-semibold text-gray-700 mb-4">Conseils et astuces keto</h3>
                    <p className="text-gray-600">
                      Voici quelques conseils pour vous aider à maintenir votre régime keto et maximiser vos résultats.
                    </p>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {mockTips.map((tip, index) => (
                      <motion.div 
                        key={index}
                        variants={{
                          hidden: { opacity: 0, y: 10 },
                          visible: { opacity: 1, y: 0 }
                        }}
                      >
                        <TipCard tip={tip} index={index} />
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}
            </div>
          </div>
          
          {/* Section d'actions rapides */}
          <motion.section 
            className="bg-white rounded-2xl shadow-lg p-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h3 className="text-lg font-semibold text-gray-700 mb-4">Actions rapides</h3>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {[
                { name: 'Ajouter un repas', icon: '🍽️' },
                { name: 'Mesurer l\'eau', icon: '💧' },
                { name: 'Peser', icon: '⚖️' },
                { name: 'Recettes keto', icon: '📝' },
                { name: 'Défis', icon: '🏆' },
                { name: 'Communauté', icon: '👥' }
              ].map((action, index) => (
                <motion.button 
                  key={index}
                  className="flex flex-col items-center justify-center p-4 rounded-xl bg-blue-50 hover:bg-blue-100 transition-colors"
                  whileHover={{ y: -5 }}
                  whileTap={{ scale: 0.95 }}
                  variants={{
                    hidden: { opacity: 0, y: 10 },
                    visible: { opacity: 1, y: 0 }
                  }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className="text-3xl mb-2">{action.icon}</div>
                  <div className="text-sm text-center font-medium text-gray-700">{action.name}</div>
                </motion.button>
              ))}
            </div>
          </motion.section>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Dashboard;

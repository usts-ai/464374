import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

interface MacroChartProps {
  data: {
    label: string;
    value: number;
    color: string;
    target: number;
  }[];
}

const MacroChart: React.FC<MacroChartProps> = ({ data }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    // Pour s'assurer que le canvas a la bonne résolution
    const devicePixelRatio = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    
    canvas.width = rect.width * devicePixelRatio;
    canvas.height = rect.height * devicePixelRatio;
    ctx.scale(devicePixelRatio, devicePixelRatio);
    
    canvas.style.width = `${rect.width}px`;
    canvas.style.height = `${rect.height}px`;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const radius = Math.min(centerX, centerY) - 15;
    
    let startAngle = -0.5 * Math.PI;
    const total = data.reduce((acc, item) => acc + item.target, 0);
    
    // Dessiner les cercles de fond
    data.forEach((item, index) => {
      const portion = item.target / total;
      const endAngle = startAngle + (2 * Math.PI * portion);
      
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius, startAngle, endAngle);
      ctx.lineWidth = 20;
      ctx.strokeStyle = `${item.color}33`; // Couleur avec opacité
      ctx.stroke();
      
      startAngle = endAngle;
    });
    
    // Réinitialiser l'angle de départ pour les données réelles
    startAngle = -0.5 * Math.PI;
    
    // Dessiner les données réelles
    data.forEach((item, index) => {
      const targetPortion = item.target / total;
      const actualPortion = (item.value / item.target) * targetPortion;
      const endAngle = startAngle + (2 * Math.PI * actualPortion);
      
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius, startAngle, endAngle);
      ctx.lineWidth = 20;
      ctx.strokeStyle = item.color;
      ctx.stroke();
      
      // Ajouter le pourcentage au centre pour chaque segment
      const midAngle = startAngle + (endAngle - startAngle) / 2;
      const percentX = centerX + Math.cos(midAngle) * (radius - 30);
      const percentY = centerY + Math.sin(midAngle) * (radius - 30);
      
      ctx.font = 'bold 12px Arial';
      ctx.fillStyle = '#fff';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(`${Math.round((item.value / item.target) * 100)}%`, percentX, percentY);
      
      startAngle = startAngle + (2 * Math.PI * targetPortion);
    });
    
    // Ajouter un cercle au centre
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius - 35, 0, 2 * Math.PI);
    ctx.fillStyle = 'white';
    ctx.fill();
    
    // Ajouter le texte "Macros" au centre
    ctx.font = 'bold 16px Arial';
    ctx.fillStyle = '#333';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('Macros', centerX, centerY - 10);
    
    // Ajouter le pourcentage total
    const totalPercentage = data.reduce((acc, item) => acc + (item.value / item.target), 0) / data.length * 100;
    ctx.font = 'bold 24px Arial';
    ctx.fillText(`${Math.round(totalPercentage)}%`, centerX, centerY + 15);
    
  }, [data]);
  
  return (
    <motion.div 
      className="bg-white rounded-2xl shadow-lg p-6 h-full"
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
    >
      <h3 className="text-lg font-semibold text-gray-700 mb-4">Répartition des macronutriments</h3>
      
      <div className="relative h-64">
        <canvas ref={canvasRef} className="w-full h-full"></canvas>
      </div>
      
      <div className="grid grid-cols-3 gap-2 mt-4">
        {data.map((item, index) => (
          <div key={index} className="flex items-center">
            <div className="w-3 h-3 rounded-full mr-2" style={{ backgroundColor: item.color }}></div>
            <div className="text-xs">
              <div className="font-medium">{item.label}</div>
              <div className="text-gray-500">{item.value}g / {item.target}g</div>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default MacroChart;

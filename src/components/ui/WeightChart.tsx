import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { UserProgress } from '../../data/mockData';

interface WeightChartProps {
  data: UserProgress[];
}

const WeightChart: React.FC<WeightChartProps> = ({ data }) => {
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
    
    // Calculer les valeurs min/max pour les axes
    const weights = data.map(item => item.weight);
    const minWeight = Math.floor(Math.min(...weights) - 1);
    const maxWeight = Math.ceil(Math.max(...weights) + 1);
    
    const padding = 40;
    const chartWidth = rect.width - padding * 2;
    const chartHeight = rect.height - padding * 2;
    
    // Dessiner l'arrière-plan
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(padding, padding, chartWidth, chartHeight);
    
    // Dessiner les lignes de grille
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 1;
    
    // Lignes horizontales
    const weightStep = Math.ceil((maxWeight - minWeight) / 5);
    for (let i = 0; i <= 5; i++) {
      const y = padding + chartHeight - (i / 5) * chartHeight;
      
      ctx.beginPath();
      ctx.moveTo(padding, y);
      ctx.lineTo(padding + chartWidth, y);
      ctx.stroke();
      
      // Ajouter les étiquettes de poids
      const weightLabel = minWeight + i * weightStep;
      ctx.font = '12px Arial';
      ctx.fillStyle = '#64748b';
      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      ctx.fillText(`${weightLabel} kg`, padding - 10, y);
    }
    
    // Lignes verticales et dates
    const dateStep = Math.ceil(data.length / Math.min(data.length, 5));
    for (let i = 0; i < data.length; i += dateStep) {
      const x = padding + (i / (data.length - 1)) * chartWidth;
      
      ctx.beginPath();
      ctx.moveTo(x, padding);
      ctx.lineTo(x, padding + chartHeight);
      ctx.stroke();
      
      // Ajouter les étiquettes de dates
      const date = new Date(data[i].date);
      const dateLabel = `${date.getDate()}/${date.getMonth() + 1}`;
      ctx.font = '12px Arial';
      ctx.fillStyle = '#64748b';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      ctx.fillText(dateLabel, x, padding + chartHeight + 10);
    }
    
    // Dessiner la ligne de progression
    ctx.strokeStyle = '#007BFF';
    ctx.lineWidth = 3;
    ctx.lineJoin = 'round';
    ctx.beginPath();
    
    data.forEach((item, index) => {
      const x = padding + (index / (data.length - 1)) * chartWidth;
      const normalizedWeight = (item.weight - minWeight) / (maxWeight - minWeight);
      const y = padding + chartHeight - normalizedWeight * chartHeight;
      
      if (index === 0) {
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }
    });
    
    ctx.stroke();
    
    // Ajouter des points pour chaque mesure avec indication de cétose
    data.forEach((item, index) => {
      const x = padding + (index / (data.length - 1)) * chartWidth;
      const normalizedWeight = (item.weight - minWeight) / (maxWeight - minWeight);
      const y = padding + chartHeight - normalizedWeight * chartHeight;
      
      // Cercle externe
      ctx.beginPath();
      ctx.arc(x, y, 8, 0, 2 * Math.PI);
      ctx.fillStyle = item.ketosis ? '#4ade80' : '#f87171';
      ctx.fill();
      
      // Cercle interne
      ctx.beginPath();
      ctx.arc(x, y, 4, 0, 2 * Math.PI);
      ctx.fillStyle = 'white';
      ctx.fill();
    });
    
  }, [data]);
  
  return (
    <motion.div 
      className="bg-white rounded-2xl shadow-lg p-6 h-full"
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      viewport={{ once: true }}
    >
      <h3 className="text-lg font-semibold text-gray-700 mb-4">Évolution du poids</h3>
      
      <div className="relative h-64">
        <canvas ref={canvasRef} className="w-full h-full"></canvas>
      </div>
      
      <div className="flex justify-center gap-6 mt-4">
        <div className="flex items-center">
          <div className="w-3 h-3 rounded-full bg-green-400 mr-2"></div>
          <span className="text-sm text-gray-600">En cétose</span>
        </div>
        <div className="flex items-center">
          <div className="w-3 h-3 rounded-full bg-red-400 mr-2"></div>
          <span className="text-sm text-gray-600">Hors cétose</span>
        </div>
      </div>
    </motion.div>
  );
};

export default WeightChart;

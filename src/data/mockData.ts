export interface FoodItem {
  id: string;
  name: string;
  calories: number;
  proteins: number;
  fats: number;
  carbs: number;
  image: string;
  category: 'breakfast' | 'lunch' | 'dinner' | 'snack';
}

export interface UserProgress {
  date: string;
  weight: number;
  ketosis: boolean;
}

export interface DailyMacros {
  date: string;
  calories: number;
  proteins: number;
  fats: number;
  carbs: number;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  read: boolean;
  date: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  targetWeight: number;
  currentWeight: number;
  startWeight: number;
  startDate: string;
  dailyCalorieGoal: number;
  dailyWaterGoal: number;
  dailyWaterCurrent: number;
  macroGoals: {
    proteins: number;
    fats: number;
    carbs: number;
  };
  currentStreak: number;
}

export const mockUser: User = {
  id: '1',
  name: 'Marie Dupont',
  email: 'marie@example.com',
  avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=300',
  targetWeight: 65,
  currentWeight: 72,
  startWeight: 78,
  startDate: '2025-07-15',
  dailyCalorieGoal: 1800,
  dailyWaterGoal: 8,
  dailyWaterCurrent: 5,
  macroGoals: {
    proteins: 120,
    fats: 140,
    carbs: 20,
  },
  currentStreak: 23,
};

export const mockFoodItems: FoodItem[] = [
  {
    id: '1',
    name: 'Omelette aux avocats',
    calories: 350,
    proteins: 20,
    fats: 28,
    carbs: 2,
    image: 'https://images.pexels.com/photos/704569/pexels-photo-704569.jpeg?auto=compress&cs=tinysrgb&w=300',
    category: 'breakfast',
  },
  {
    id: '2',
    name: 'Salade de poulet et avocat',
    calories: 420,
    proteins: 35,
    fats: 30,
    carbs: 3,
    image: 'https://images.pexels.com/photos/1640770/pexels-photo-1640770.jpeg?auto=compress&cs=tinysrgb&w=300',
    category: 'lunch',
  },
  {
    id: '3',
    name: 'Saumon grillé et légumes',
    calories: 480,
    proteins: 40,
    fats: 32,
    carbs: 1,
    image: 'https://images.pexels.com/photos/262959/pexels-photo-262959.jpeg?auto=compress&cs=tinysrgb&w=300',
    category: 'dinner',
  },
  {
    id: '4',
    name: 'Noix mélangées',
    calories: 180,
    proteins: 5,
    fats: 16,
    carbs: 4,
    image: 'https://images.pexels.com/photos/1295572/pexels-photo-1295572.jpeg?auto=compress&cs=tinysrgb&w=300',
    category: 'snack',
  },
  {
    id: '5',
    name: 'Smoothie keto à la fraise',
    calories: 220,
    proteins: 10,
    fats: 18,
    carbs: 5,
    image: 'https://images.pexels.com/photos/775032/pexels-photo-775032.jpeg?auto=compress&cs=tinysrgb&w=300',
    category: 'breakfast',
  },
  {
    id: '6',
    name: 'Bœuf bourguignon sans pommes de terre',
    calories: 550,
    proteins: 45,
    fats: 40,
    carbs: 2,
    image: 'https://images.pexels.com/photos/675951/pexels-photo-675951.jpeg?auto=compress&cs=tinysrgb&w=300',
    category: 'dinner',
  },
];

export const mockProgress: UserProgress[] = [
  { date: '2025-08-09', weight: 78.0, ketosis: false },
  { date: '2025-08-16', weight: 76.5, ketosis: false },
  { date: '2025-08-23', weight: 75.0, ketosis: true },
  { date: '2025-08-30', weight: 73.8, ketosis: true },
  { date: '2025-09-06', weight: 72.0, ketosis: true },
];

export const mockDailyMacros: DailyMacros[] = [
  { date: '2025-09-02', calories: 1750, proteins: 115, fats: 135, carbs: 18 },
  { date: '2025-09-03', calories: 1820, proteins: 125, fats: 140, carbs: 16 },
  { date: '2025-09-04', calories: 1650, proteins: 108, fats: 130, carbs: 15 },
  { date: '2025-09-05', calories: 1900, proteins: 130, fats: 148, carbs: 19 },
  { date: '2025-09-06', calories: 1780, proteins: 118, fats: 142, carbs: 17 },
  { date: '2025-09-07', calories: 1830, proteins: 122, fats: 145, carbs: 18 },
  { date: '2025-09-08', calories: 1600, proteins: 105, fats: 125, carbs: 16 },
];

export const mockNotifications: Notification[] = [
  {
    id: '1',
    title: 'N\'oubliez pas votre repas de midi',
    message: 'C\'est l\'heure de noter votre repas du midi pour rester sur la bonne voie !',
    read: false,
    date: '2025-09-08T12:30:00',
  },
  {
    id: '2',
    title: 'Félicitations !',
    message: 'Vous avez atteint votre objectif d\'eau pour aujourd\'hui !',
    read: true,
    date: '2025-09-07T18:45:00',
  },
  {
    id: '3',
    title: 'Rappel d\'activité',
    message: 'Une petite marche de 15 minutes vous aiderait à booster votre métabolisme !',
    read: false,
    date: '2025-09-08T10:15:00',
  },
  {
    id: '4',
    title: 'Nouvelle recette keto',
    message: 'Découvrez notre nouvelle recette de muffins keto au chocolat !',
    read: false,
    date: '2025-09-07T08:30:00',
  },
];

export const mockTips = [
  "Pensez à boire au moins 2L d'eau par jour pour favoriser la cétose.",
  "Les avocats sont riches en graisses saines et faibles en glucides.",
  "Essayez de limiter votre consommation de protéines à 20-25% de votre apport calorique total.",
  "Les noix et les graines sont d'excellentes sources de graisses pour un régime keto.",
  "N'oubliez pas d'inclure des légumes verts à feuilles dans votre alimentation quotidienne.",
  "Le sel est votre ami en régime keto - il aide à maintenir l'équilibre électrolytique.",
  "Prenez des photos de votre progression, pas seulement des mesures de poids.",
];

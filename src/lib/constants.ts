// Colors - Premium Dark Mode
export const COLORS = {
  background: {
    primary: '#050505',
    secondary: '#0A0A0A',
    tertiary: '#0F0F0F',
  },
  text: {
    primary: '#FAFAFA',
    secondary: '#A1A1AA',
    disabled: '#52525B',
  },
  border: 'rgba(255,255,255,0.06)',
  accent: {
    cyan: '#22D3EE',
    indigo: '#4F46E5',
    glow: 'rgba(34,211,238,0.3)',
  },
};

// Ritual Blocks
export const RITUAL_BLOCKS = {
  morning: {
    label: '🌅 Ritual da Manhã',
    time: '5h-11h',
    icon: 'Sunrise',
  },
  afternoon: {
    label: '☀️ Ritual da Tarde',
    time: '12h-17h',
    icon: 'Sun',
  },
  evening: {
    label: '🌙 Ritual da Noite',
    time: '18h-22h',
    icon: 'Moon',
  },
  sleep: {
    label: '😴 Ritual do Sono',
    time: '22h-5h',
    icon: 'Zap',
  },
};

// Default Rewards
export const DEFAULT_REWARDS = [
  {
    name: '🍽️ Jantar especial',
    coins_cost: 200,
    category: 'experience',
    icon: 'UtensilsCrossed',
  },
  {
    name: '🎮 1h de game/lazer',
    coins_cost: 100,
    category: 'leisure',
    icon: 'Gamepad2',
  },
  {
    name: '😴 Manhã de descanso',
    coins_cost: 300,
    category: 'rest',
    icon: 'Bed',
  },
  {
    name: '🛍️ Compra desejada',
    coins_cost: 500,
    category: 'shopping',
    icon: 'ShoppingBag',
  },
  {
    name: '🎬 Cinema/streaming',
    coins_cost: 150,
    category: 'entertainment',
    icon: 'Film',
  },
];

// Habit Types
export const HABIT_TYPES = {
  standard: {
    label: 'Hábito Padrão',
    icon: 'CheckCircle2',
  },
  reading: {
    label: 'Leitura',
    icon: 'BookOpen',
  },
  meditation: {
    label: 'Meditação',
    icon: 'Lightbulb',
  },
  english: {
    label: 'Inglês',
    icon: 'Globe',
  },
  workout: {
    label: 'Treino',
    icon: 'Dumbbell',
  },
  custom: {
    label: 'Customizado',
    icon: 'Star',
  },
};

// Streak Multipliers
export const STREAK_MULTIPLIERS = {
  base: 1,
  seven_days: 1.5,
  thirty_days: 2,
  ninety_days: 3,
};

// Mood Levels
export const MOOD_LEVELS = [
  { value: 1, emoji: '😢', label: 'Terrível' },
  { value: 2, emoji: '😞', label: 'Ruim' },
  { value: 3, emoji: '😐', label: 'Normal' },
  { value: 4, emoji: '🙂', label: 'Bom' },
  { value: 5, emoji: '😄', label: 'Excelente' },
];

// Target Areas
export const TARGET_AREAS = [
  { id: 'health', label: '💪 Saúde', icon: 'Heart' },
  { id: 'finance', label: '💰 Finanças', icon: 'TrendingUp' },
  { id: 'mind', label: '🧠 Mente', icon: 'Brain' },
  { id: 'relationships', label: '👥 Relacionamentos', icon: 'Users' },
  { id: 'career', label: '🚀 Carreira', icon: 'Briefcase' },
  { id: 'spirituality', label: '✨ Espiritualidade', icon: 'Sparkles' },
];

// Navigation Tabs
export const NAV_TABS = [
  { id: 'dashboard', label: 'Dashboard', icon: 'LayoutGrid' },
  { id: 'planning', label: 'Planning', icon: 'Calendar' },
  { id: 'identity', label: 'Identidade', icon: 'User' },
  { id: 'journal', label: 'Diário', icon: 'BookMarked' },
  { id: 'shop', label: 'Loja', icon: 'ShoppingBag' },
];

// Admin Tabs
export const ADMIN_TABS = [
  { id: 'dashboard-admin', label: 'Dashboard', icon: 'LayoutGrid' },
  { id: 'habits-admin', label: 'Hábitos', icon: 'CheckCircle2' },
  { id: 'vices-admin', label: 'Vícios', icon: 'AlertCircle' },
  { id: 'rewards-admin', label: 'Recompensas', icon: 'Gift' },
  { id: 'users-admin', label: 'Usuários', icon: 'Users' },
];

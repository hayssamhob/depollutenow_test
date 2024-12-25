// CSR Bonus Schedule
export const CSR_BONUS_SCHEDULE = [
  { date: '2024-12-12', bonus: 275 },
  { date: '2024-12-13', bonus: 270 },
  { date: '2024-12-14', bonus: 270 },
  { date: '2024-12-15', bonus: 265 },
  { date: '2024-12-16', bonus: 260 },
  { date: '2024-12-17', bonus: 255 },
  { date: '2024-12-18', bonus: 250 },
  { date: '2024-12-19', bonus: 245 },
  { date: '2024-12-20', bonus: 240 },
  { date: '2024-12-21', bonus: 235 },
  { date: '2024-12-22', bonus: 230 },
  { date: '2024-12-23', bonus: 225 },
  { date: '2024-12-24', bonus: 220 },
  { date: '2024-12-25', bonus: 215 },
  { date: '2024-12-26', bonus: 210 },
  { date: '2024-12-27', bonus: 205 },
  { date: '2024-12-28', bonus: 204 },
  { date: '2024-12-29', bonus: 203 },
  { date: '2024-12-30', bonus: 202 },
  { date: '2024-12-31', bonus: 200 }
];

export interface BonusInfo {
  currentBonus: number;
  nextBonus: number;
  weekRange: string;
  nextWeekRange: string;
  nextWeekDates: string;
}

// Pricing constants
export const AMPLIVO_PRICE = 0.13; // €0.13 per kg of plastic
export const MARKET_PRICE = 0.20; // €0.20 per CSR credit

export interface PackageValue {
  basePlasticAmount: number;    // Base amount without bonus
  totalPlasticAmount: number;   // Amount with bonus applied
  csrCredits: number;          // Total plastic * 10
  marketValue: number;         // (CSR credits * market price) / 10
}

// Function to get current and next day bonus
export const getCurrentAndNextBonus = (): BonusInfo => {
  const today = new Date();
  const todayStr = today.toISOString().split('T')[0];
  
  // Find current bonus
  const currentBonus = CSR_BONUS_SCHEDULE.find(item => item.date === todayStr)?.bonus || 200;
  
  // Find next day bonus
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);
  const tomorrowStr = tomorrow.toISOString().split('T')[0];
  const nextBonus = CSR_BONUS_SCHEDULE.find(item => item.date === tomorrowStr)?.bonus || 200;

  // Find current week range
  const currentWeekStart = new Date(today);
  currentWeekStart.setDate(today.getDate() - today.getDay());
  const currentWeekEnd = new Date(currentWeekStart);
  currentWeekEnd.setDate(currentWeekStart.getDate() + 6);

  const weekBonuses = CSR_BONUS_SCHEDULE
    .filter(item => {
      const date = new Date(item.date);
      return date >= currentWeekStart && date <= currentWeekEnd;
    })
    .map(item => item.bonus);

  const weekRange = weekBonuses.length > 0 
    ? `${Math.max(...weekBonuses)}-${Math.min(...weekBonuses)}`
    : '235-210';

  // Find next week range
  const nextWeekStart = new Date(currentWeekEnd);
  nextWeekStart.setDate(currentWeekEnd.getDate() + 1);
  const nextWeekEnd = new Date(currentWeekEnd);
  nextWeekEnd.setDate(nextWeekStart.getDate() + 6);

  const nextWeekBonuses = CSR_BONUS_SCHEDULE
    .filter(item => {
      const date = new Date(item.date);
      return date >= nextWeekStart && date <= nextWeekEnd;
    })
    .map(item => item.bonus);

  const nextWeekRange = nextWeekBonuses.length > 0
    ? `${Math.max(...nextWeekBonuses)}-${Math.min(...nextWeekBonuses)}`
    : '205-200';

  return {
    currentBonus,
    nextBonus,
    weekRange,
    nextWeekRange,
    nextWeekDates: `${nextWeekStart.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}-${nextWeekEnd.toLocaleDateString('en-US', { day: 'numeric' })}, 2024`
  };
};

// Function to calculate package value with bonus
export const calculatePackageValue = async (price: number, bonus: number): Promise<PackageValue> => {
  // Calculate base plastic amount (price / AMPLIVO_PRICE)
  const basePlasticAmount = price / AMPLIVO_PRICE;
  
  // Calculate total plastic amount with bonus
  const totalPlasticAmount = basePlasticAmount * (1 + bonus / 100);
  
  // Calculate CSR credits (total plastic * 10)
  const csrCredits = totalPlasticAmount * 10;
  
  // Calculate market value (CSR credits * market price)
  const marketValue = (csrCredits * MARKET_PRICE) / 10;
  
  return {
    basePlasticAmount,
    totalPlasticAmount,
    csrCredits,
    marketValue
  };
};

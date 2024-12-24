import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getCurrentAndNextBonus } from '@/lib/bonus';

export const BonusBanner: React.FC = () => {
  const [currentBonus, setCurrentBonus] = useState(0);
  const [nextBonus, setNextBonus] = useState(0);

  const updateBonuses = () => {
    const { currentBonus: current, nextBonus: next } = getCurrentAndNextBonus();
    setCurrentBonus(current);
    setNextBonus(next);
  };

  useEffect(() => {
    // Initial update
    updateBonuses();

    // Calculate time until next midnight GMT
    const now = new Date();
    const tomorrow = new Date();
    tomorrow.setUTCHours(24, 0, 0, 0);
    const msUntilMidnight = tomorrow.getTime() - now.getTime();

    // Set initial timeout to update at midnight GMT
    const timeoutId = setTimeout(() => {
      updateBonuses();
      
      // Then set interval to update every 24 hours
      const intervalId = setInterval(updateBonuses, 24 * 60 * 60 * 1000);
      
      return () => clearInterval(intervalId);
    }, msUntilMidnight);

    return () => clearTimeout(timeoutId);
  }, []);

  return (
    <div className="bg-gradient-to-r from-red-500 to-purple-500 text-white fixed w-full z-50">
      <div className="container mx-auto px-4 py-2 max-w-[1920px] 2xl:px-8">
        <Link to="/investment/packages" className="block hover:opacity-90 transition-opacity">
          <div className="flex items-center justify-center gap-2">
            <span className="animate-pulse inline-block h-2 w-2 rounded-full bg-white"></span>
            <p className="text-sm font-medium md:text-base">
              Limited Time Offer - Week 4: Get 235-210% CSR Bonus • TODAY'S BONUS: {currentBonus}% - TOMORROW: {nextBonus}% • Ends December 31st
            </p>
            <span className="text-xs bg-white/20 rounded px-2 py-0.5 ml-2">Click for details</span>
          </div>
        </Link>
      </div>
    </div>
  );
};

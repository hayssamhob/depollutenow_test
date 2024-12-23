import { Info } from 'lucide-react';
import { getCurrentAndNextBonus } from '@/lib/bonus';

interface BonusTooltipProps {
  className?: string;
}

export function BonusTooltip({ className = '' }: BonusTooltipProps) {
  const { currentBonus, nextBonus, hoursUntilNext } = getCurrentAndNextBonus();
  
  return (
    <div className={`inline-flex items-center group relative ${className}`}>
      <button className="inline-flex items-center justify-center rounded-full w-4 h-4 bg-green-100 hover:bg-green-200 transition-colors">
        <Info className="h-3 w-3 text-green-600" />
      </button>
      <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 bg-gray-900 text-white px-3 py-2 rounded text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity z-10 w-max">
        <div className="font-medium mb-1">Current Bonus: {currentBonus}%</div>
        <div className="text-gray-300">Next Bonus: {nextBonus}% (in {hoursUntilNext}h)</div>
        <div className="text-gray-400 text-[10px] mt-1">Bonus decreases daily until Dec 31, 2024</div>
        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/2 rotate-45 w-2 h-2 bg-gray-900"></div>
      </div>
    </div>
  );
}

export function BonusBanner() {
  return (
    <div className="fixed top-0 left-0 right-0 h-10 bg-gradient-to-r from-purple-600 to-purple-400 text-white z-50">
      <div className="h-full flex items-center justify-center text-sm px-4">
        <span>
          Limited Time Offer - Week 4: Get 235-210% CSR Bonus • TODAY'S BONUS: 225% • TOMORROW: 220% • Ends December 31st
        </span>
        <button className="ml-2 px-2 py-0.5 bg-white/20 rounded text-xs hover:bg-white/30">
          Click for details
        </button>
      </div>
    </div>
  );
}

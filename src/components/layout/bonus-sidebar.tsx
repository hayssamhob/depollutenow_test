import { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { XMarkIcon, ClockIcon } from '@heroicons/react/24/solid';
import Lottie from 'lottie-react';
import countdownAnimation from './countdown-animation';

export function BonusSidebar() {
  const [isVisible, setIsVisible] = useState(true);
  const [timeLeft, setTimeLeft] = useState('');
  const sidebarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const calculateTimeLeft = () => {
      const deadline = new Date('2024-12-31T23:59:59');
      const now = new Date();
      const diff = deadline.getTime() - now.getTime();
      
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      
      return `${days} days ${hours} hours`;
    };

    // Initial calculation
    setTimeLeft(calculateTimeLeft());

    // Update every hour
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000 * 60 * 60); // Update every hour

    return () => clearInterval(timer);
  }, []);

  const handleClose = () => {
    setIsVisible(false);
    localStorage.setItem('bonusSidebarClosedTime', new Date().getTime().toString());
  };

  if (!isVisible) return null;

  return (
    <aside
      ref={sidebarRef}
      id="bonus-sidebar"
      className="fixed left-4 bottom-4 z-[100] w-[280px] bg-white rounded-lg shadow-lg border border-gray-200"
    >
      <button
        onClick={handleClose}
        className="absolute -right-2 -top-2 w-6 h-6 flex items-center justify-center bg-white hover:bg-gray-100 text-gray-500 hover:text-gray-700 rounded-full shadow-md transition-colors cursor-pointer z-[101] ring-1 ring-gray-200"
      >
        <XMarkIcon className="h-4 w-4" />
      </button>

      <div className="p-4">
        {/* Logo positioned halfway above the content */}
        <section id="header-section">
          <Link 
            to="/opportunity" 
            className="relative -top-10 block group hover:opacity-95 transition-opacity"
          >
            <div className="flex flex-col items-center">
              <div className="relative">
                <div id="languette" className="bg-white pb-14 rounded-t-full rounded-b-none p-3 pt-4 shadow-lg transform group-hover:scale-105 transition-transform" style={{ borderBottomLeftRadius: '0px', borderBottomRightRadius: '0px' }}>
                  <img
                    src="/images/Logo-CSR-Plastic-Credit.png"
                    alt="CSR Plastic Credits are GOLD"
                    className="h-16 w-16 object-contain mb-3"
                  />
                  <div className="absolute bottom-2 left-0 right-0 text-center">
                    <h2 className="text-sm font-bold text-gray-900 underline decoration-gray-300 group-hover:decoration-gray-600">
                      CSR Plastic Credits
                      <br />
                      are <span className="text-yellow-600">GOLD!</span>
                    </h2>
                  </div>
                </div>
              </div>
            </div>
          </Link>
        </section>

        <div className="-mt-1">
          <section id="csr-offer">
            <div className="bg-gradient-to-br from-red-600/90 via-red-500/90 to-purple-600/90 p-3 rounded-lg text-center relative overflow-hidden group">
              <div className="absolute inset-0 bg-black/10 backdrop-blur-sm"></div>
              <div className="relative">
                <h3 className="text-sm font-bold text-red-100">Last Days to Secure</h3>
                <div className="mt-2 space-y-1">
                  <p className="text-xs tracking-wide text-yellow-300/90 uppercase">YOUR</p>
                  <p className="text-xl font-black bg-gradient-to-r from-yellow-200 via-yellow-300 to-yellow-400 text-transparent bg-clip-text">
                    Original CSR
                  </p>
                  <p className="text-base font-extrabold text-white">
                    Plastic Credits!
                  </p>
                  <p className="font-mono text-xs font-bold text-yellow-300 animate-pulse mt-2">
                    Only {timeLeft} remaining
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>

        <div id="cta-section" className="mt-3">
          <Link 
            to="/PNP/packages"
            className="block w-full text-center bg-green-600 hover:bg-green-700 text-white text-sm font-semibold px-3 py-2 rounded-md transition-colors"
            aria-label="Get your CSR credits now"
          >
            Get Your Credits NOW
          </Link>
        </div>

        <section id="countdown-section" className="mt-3 bg-gradient-to-br from-red-600 via-red-500 to-purple-600 text-white p-3 rounded-lg text-center shadow-lg">
          <div className="mb-2">
            <div className="text-xs uppercase tracking-wider text-red-100">TIME-SENSITIVE OPPORTUNITY</div>
            <div className="bg-black/20 backdrop-blur-sm rounded-md p-3 mb-2 relative overflow-hidden">
              <div className="text-sm font-bold">ACT BEFORE</div>
              <div className="text-base font-black">DECEMBER</div>
              <div className="text-base font-black">31ST</div>
              <div className="text-sm font-bold text-yellow-300">MIDNIGHT</div>
            </div>
          </div>
          <div className="h-12 w-12 mx-auto">
            <Lottie animationData={countdownAnimation} loop={true} />
          </div>
        </section>
      </div>
    </aside>
  );
}

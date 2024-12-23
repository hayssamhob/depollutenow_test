import { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { XMarkIcon, ClockIcon } from '@heroicons/react/24/solid';
import Lottie from 'lottie-react';
import countdownAnimation from './countdown-animation';
import { BonusTooltip } from '@/components/shared/bonus-tooltip';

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
      className="fixed left-4 bottom-0 z-[100] w-[280px]"
    >
      <button
        onClick={handleClose}
        className="absolute -right-2 -top-2 z-10 rounded-full bg-white p-1 shadow-md transition-transform hover:scale-110 active:scale-95"
      >
        <XMarkIcon className="h-4 w-4" />
      </button>

      <div className="relative flex h-full flex-col gap-4 rounded-tl-3xl bg-gradient-to-b from-sky-200 via-white to-green-500 p-4 pb-0 shadow-2xl">
        {/* Floating Logo Section */}
        <div className="relative">
          <div className="absolute left-1/2 -translate-x-1/2 -top-16">
            <img
              src="/images/Logo-CSR-Plastic-Credit.png"
              alt="CSR Plastic Credits are GOLD"
              className="h-32 w-32 object-contain"
            />
          </div>
        </div>

        {/* Main Content */}
        <div className="bg-white rounded-lg shadow-lg border border-gray-200 pt-14" 
             style={{ 
               borderTopLeftRadius: '50% 20%',
               borderTopRightRadius: '50% 20%'
             }}>
          <div className="p-3">
            <div className="text-center space-y-0">
              <p className="text-sm font-bold text-gray-900">CSR Plastic</p>
              <p className="text-sm font-bold text-gray-900">Credits</p>
              <p className="text-sm font-medium text-gray-900">are</p>
              <div className="flex flex-col -space-y-1">
                <p className="text-3xl font-black bg-gradient-to-r from-green-500 via-green-400 to-green-600 text-transparent bg-clip-text tracking-wide">GREEN</p>
                <div className="relative">
                  <p className="text-4xl font-black bg-gradient-to-r from-yellow-400 via-yellow-300 to-yellow-500 text-transparent bg-clip-text tracking-wide drop-shadow-sm">GOLD</p>
                  <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute -top-1 left-2 animate-ping-slow">
                      <div className="w-1 h-1 bg-yellow-300/60 rounded-full blur-[1px]"></div>
                    </div>
                    <div className="absolute top-1 right-3 animate-ping-slow delay-300">
                      <div className="w-1.5 h-1.5 bg-yellow-400/60 rounded-full blur-[1px]"></div>
                    </div>
                    <div className="absolute bottom-0 left-1/4 animate-ping-slow delay-500">
                      <div className="w-1 h-1 bg-yellow-300/60 rounded-full blur-[1px]"></div>
                    </div>
                    <div className="absolute -top-2 left-1/3 animate-float-diagonal-1 delay-[500ms] text-yellow-400/80 text-xs">★</div>
                    <div className="absolute top-0 left-1/4 animate-float-diagonal-2 delay-[2000ms] text-yellow-400/80 text-xs">★</div>
                    <div className="absolute bottom-0 right-1/4 animate-float-diagonal-3 delay-[1000ms] text-yellow-400/80 text-xs">★</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="-mb-2">
              <section id="csr-offer">
                <div className="bg-gradient-to-br from-red-600/90 via-red-500/90 to-purple-600/90 p-3 rounded-lg text-center relative overflow-hidden group">
                  <div className="absolute inset-0 bg-black/10 backdrop-blur-sm"></div>
                  <div className="relative">
                    <h3 className="text-base font-bold text-red-100">Last Days to Secure</h3>
                    <div className="mt-2 space-y-0">
                      <div className="bg-black/20 backdrop-blur-sm rounded-md p-2 mb-1 relative overflow-hidden">
                        <div className="absolute inset-0 pointer-events-none">
                          <div className="absolute top-1 left-1 animate-ping-slow">
                            <div className="w-1.5 h-1.5 bg-yellow-300/40 rounded-full blur-[1px]"></div>
                          </div>
                          <div className="absolute top-3 right-3 animate-ping-slow delay-300">
                            <div className="w-2 h-2 bg-red-300/40 rounded-full blur-[1px]"></div>
                          </div>
                          <div className="absolute bottom-2 left-4 animate-ping-slow delay-700">
                            <div className="w-1.5 h-1.5 bg-orange-300/40 rounded-full blur-[1px]"></div>
                          </div>
                          <div className="absolute bottom-4 right-1 animate-ping-slow delay-500">
                            <div className="w-1.5 h-1.5 bg-yellow-300/40 rounded-full blur-[1px]"></div>
                          </div>
                          <div className="absolute top-1 left-1/4 animate-sparkle delay-100">
                            <div className="w-0.5 h-0.5 bg-yellow-200 rotate-45"></div>
                          </div>
                          <div className="absolute top-2 right-1/3 animate-sparkle delay-300">
                            <div className="w-0.5 h-0.5 bg-yellow-200 rotate-45"></div>
                          </div>
                          <div className="absolute bottom-1 left-1/3 animate-sparkle delay-500">
                            <div className="w-0.5 h-0.5 bg-yellow-200 rotate-45"></div>
                          </div>
                          <div className="absolute bottom-3 right-1/4 animate-sparkle delay-700">
                            <div className="w-0.5 h-0.5 bg-yellow-200 rotate-45"></div>
                          </div>
                        </div>
                        <div className="relative">
                          <p className="text-xs tracking-wide text-yellow-300/90 uppercase">YOUR</p>
                          <p className="text-2xl font-black bg-gradient-to-r from-yellow-200 via-yellow-300 to-yellow-400 text-transparent bg-clip-text">Original CSR</p>
                          <p className="text-base font-extrabold text-white">Plastic Credits!</p>
                          <p className="font-mono text-xs font-bold text-yellow-300 animate-pulse mt-2">Only {timeLeft} remaining</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            </div>

            <div id="cta-section" className="my-4">
              <Link 
                to="/PNP/packages"
                onClick={handleClose}
                className="block w-full text-center bg-green-600 hover:bg-green-700 text-white text-sm font-semibold px-3 py-1.5 rounded-md transition-colors"
                aria-label="Get your CSR credits now"
              >
                Get Your Credits NOW
              </Link>
            </div>

            <div className="relative">
              {/* Grass container */}
              <div className="fixed bottom-0 left-0 right-0 h-40 overflow-hidden z-10">
                <div className="relative w-full h-full">
                  {/* Background layer - Tallest blades */}
                  {[...Array(60)].map((_, i) => (
                    <div 
                      key={`blade1-${i}`} 
                      className={`absolute bottom-0 origin-bottom animate-sway-slow-${1 + (i % 3)}`}
                      style={{
                        left: `${Math.random() * 100}%`,
                        width: `${3 + Math.random() * 4}px`,
                        height: `${28 + Math.random() * 16}px`,
                        transform: `rotate(${-30 + Math.random() * 60}deg)`,
                        animationDelay: `${Math.random() * 3000}ms`,
                        zIndex: 1
                      }}
                    >
                      <div 
                        className="absolute inset-0 bg-gradient-to-t from-green-800 to-green-600"
                        style={{
                          clipPath: `polygon(${20 + Math.random() * 30}% 100%, 50% 0%, ${50 + Math.random() * 30}% 100%)`
                        }}
                      ></div>
                    </div>
                  ))}

                  {/* Middle layer - Lots of medium height blades */}
                  {[...Array(100)].map((_, i) => (
                    <div 
                      key={`blade2-${i}`} 
                      className={`absolute bottom-0 origin-bottom animate-sway-slow-${1 + (i % 3)}`}
                      style={{
                        left: `${Math.random() * 100}%`,
                        width: `${2 + Math.random() * 3}px`,
                        height: `${20 + Math.random() * 12}px`,
                        transform: `rotate(${-35 + Math.random() * 70}deg)`,
                        animationDelay: `${Math.random() * 3000}ms`,
                        zIndex: 2
                      }}
                    >
                      <div 
                        className="absolute inset-0 bg-gradient-to-t from-green-700 to-green-500"
                        style={{
                          clipPath: `polygon(${30 + Math.random() * 20}% 100%, 50% 0%, ${50 + Math.random() * 20}% 100%)`
                        }}
                      ></div>
                    </div>
                  ))}

                  {/* Dense front layer - Many shorter blades */}
                  {[...Array(150)].map((_, i) => (
                    <div 
                      key={`blade3-${i}`} 
                      className={`absolute bottom-0 origin-bottom animate-sway-slow-${1 + (i % 3)}`}
                      style={{
                        left: `${Math.random() * 100}%`,
                        width: `${1 + Math.random() * 2}px`,
                        height: `${12 + Math.random() * 10}px`,
                        transform: `rotate(${-40 + Math.random() * 80}deg)`,
                        animationDelay: `${Math.random() * 3000}ms`,
                        zIndex: 3
                      }}
                    >
                      <div 
                        className="absolute inset-0 bg-gradient-to-t from-green-600 to-green-400"
                        style={{
                          clipPath: `polygon(${40 + Math.random() * 10}% 100%, 50% 0%, ${50 + Math.random() * 10}% 100%)`
                        }}
                      ></div>
                    </div>
                  ))}

                  {/* Extra dense front detail - Tiny blades for fullness */}
                  {[...Array(200)].map((_, i) => (
                    <div 
                      key={`blade4-${i}`} 
                      className={`absolute bottom-0 origin-bottom animate-sway-slow-${1 + (i % 3)}`}
                      style={{
                        left: `${Math.random() * 100}%`,
                        width: `${0.5 + Math.random() * 1}px`,
                        height: `${8 + Math.random() * 6}px`,
                        transform: `rotate(${-45 + Math.random() * 90}deg)`,
                        animationDelay: `${Math.random() * 3000}ms`,
                        zIndex: 4
                      }}
                    >
                      <div 
                        className="absolute inset-0 bg-gradient-to-t from-green-500 to-green-300"
                        style={{
                          clipPath: `polygon(${45 + Math.random() * 5}% 100%, 50% 0%, ${50 + Math.random() * 5}% 100%)`
                        }}
                      ></div>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Countdown section */}
              <section id="countdown-section" className="-mt-2 bg-gradient-to-br from-red-600 via-red-500 to-purple-600 text-white p-3 rounded-lg text-center shadow-lg">
                <div className="mb-1">
                  <div className="text-xs uppercase tracking-wider text-red-100">TIME-SENSITIVE OPPORTUNITY</div>
                  <div className="bg-black/20 backdrop-blur-sm rounded-md p-2 mb-1 relative overflow-hidden">
                    <div className="absolute inset-0 pointer-events-none">
                      <div className="absolute top-2 left-2 animate-ping-slow">
                        <div className="w-2 h-2 bg-yellow-300/40 rounded-full blur-[1px]"></div>
                      </div>
                      <div className="absolute top-4 right-4 animate-ping-slow delay-300">
                        <div className="w-3 h-3 bg-red-300/40 rounded-full blur-[1px]"></div>
                      </div>
                      <div className="absolute bottom-3 left-6 animate-ping-slow delay-700">
                        <div className="w-2 h-2 bg-orange-300/40 rounded-full blur-[1px]"></div>
                      </div>
                      <div className="absolute bottom-6 right-2 animate-ping-slow delay-500">
                        <div className="w-2 h-2 bg-yellow-300/40 rounded-full blur-[1px]"></div>
                      </div>
                      <div className="absolute top-1 left-1/4 animate-sparkle delay-100">
                        <div className="w-1 h-1 bg-yellow-200 rotate-45"></div>
                      </div>
                      <div className="absolute top-3 right-1/3 animate-sparkle delay-300">
                        <div className="w-1 h-1 bg-yellow-200 rotate-45"></div>
                      </div>
                      <div className="absolute bottom-2 left-1/3 animate-sparkle delay-500">
                        <div className="w-1 h-1 bg-yellow-200 rotate-45"></div>
                      </div>
                      <div className="absolute bottom-4 right-1/4 animate-sparkle delay-700">
                        <div className="w-1 h-1 bg-yellow-200 rotate-45"></div>
                      </div>
                      <div className="absolute top-2 right-1/4 animate-float-diagonal-1 delay-[0ms] text-yellow-400/80 text-xs">★</div>
                      <div className="absolute bottom-3 left-1/4 animate-float-diagonal-2 delay-[3000ms] text-yellow-400/80 text-xs">★</div>
                      <div className="absolute top-1/2 right-4 animate-float-diagonal-3 delay-[1500ms] text-yellow-400/80 text-xs">★</div>
                    </div>
                    <div className="relative border-l-2 border-red-400 pl-2">
                      <p className="text-xs font-medium text-red-100 uppercase tracking-wide">Act before</p>
                      <div className="mt-0.5">
                        <p className="text-xl font-black tracking-tight text-white leading-none group-hover:scale-105 transition-transform">DECEMBER 31ST</p>
                        <p className="text-2xl font-black bg-gradient-to-r from-red-400 via-yellow-300 to-orange-300 text-transparent bg-clip-text mt-0.5 group-hover:scale-105 transition-transform">MIDNIGHT</p>
                        <div className="mt-1 animate-spin">
                          <span className="text-xl">🕐</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}

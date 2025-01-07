import { MenuItem } from '@/types/navigation';
import { ChevronDown } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

interface DropdownMenuProps {
  item: MenuItem;
  isActive: boolean;
}

export const DropdownMenu = ({ item, isActive }: DropdownMenuProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const closeTimeoutRef = useRef<NodeJS.Timeout>();
  const location = useLocation();
  const isTouchDevice = 'ontouchstart' in window;
  const CLOSE_DELAY = 200; // Increased delay for better tolerance
  const TOLERANCE = 20; // Increased tolerance for diagonal movements

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      if (closeTimeoutRef.current) {
        clearTimeout(closeTimeoutRef.current);
      }
    };
  }, []);

  const handleMouseEnter = () => {
    if (!isTouchDevice) {
      if (closeTimeoutRef.current) {
        clearTimeout(closeTimeoutRef.current);
      }
      setIsOpen(true);
    }
  };

  const isInVerticalArea = (mouseX: number, mouseY: number, rect: DOMRect) => {
    // Add extra padding to the left and right for diagonal movements
    const horizontalPadding = TOLERANCE * 2;
    return mouseX >= rect.left - horizontalPadding &&
           mouseX <= rect.right + horizontalPadding &&
           mouseY >= rect.top - TOLERANCE &&
           mouseY <= rect.bottom + TOLERANCE;
  };

  const handleMouseLeave = (e: React.MouseEvent) => {
    if (!isTouchDevice) {
      const menuRect = menuRef.current?.getBoundingClientRect();
      if (menuRect) {
        const mouseX = e.clientX;
        const mouseY = e.clientY;

        if (!isInVerticalArea(mouseX, mouseY, menuRect)) {
          // Clear any existing timeout
          if (closeTimeoutRef.current) {
            clearTimeout(closeTimeoutRef.current);
          }
          
          // Set new timeout for closing
          closeTimeoutRef.current = setTimeout(() => {
            // Double check position before closing
            const currentRect = menuRef.current?.getBoundingClientRect();
            if (currentRect && !isInVerticalArea(e.clientX, e.clientY, currentRect)) {
              setIsOpen(false);
            }
          }, CLOSE_DELAY);
        }
      }
    }
  };

  const handleClick = (e: React.MouseEvent) => {
    if (isTouchDevice && item.subItems?.length) {
      e.preventDefault();
      setIsOpen(!isOpen);
    }
  };

  const handleSubItemClick = (sectionId?: string) => {
    setIsOpen(false);
    if (sectionId) {
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    }
  };

  return (
    <div
      ref={menuRef}
      className="relative"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <Link
        to={item.href}
        onClick={handleClick}
        className={`text-center flex items-center justify-center space-x-1 text-base font-bold transition-all duration-300 relative px-3 
          ${isActive ? 'text-blue-600' : 'text-gray-700 hover:text-blue-600'}
          ${item.subItems?.length ? 'pr-6' : ''}`}
        aria-expanded={isOpen}
        aria-haspopup={item.subItems?.length ? 'true' : 'false'}
      >
        <span>{item.name}</span>
        {item.subItems?.length && (
          <ChevronDown
            className={`w-4 h-4 transition-transform duration-200 ${
              isOpen ? 'transform rotate-180' : ''
            }`}
          />
        )}
      </Link>

      {item.subItems?.length && isOpen && (
        <div
          className="absolute left-0 mt-2 w-48 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 z-50"
          role="menu"
          aria-orientation="vertical"
          aria-labelledby="menu-button"
        >
          <div className="py-1" role="none">
            {item.subItems.map((subItem, index) => (
              <Link
                key={index}
                to={subItem.href}
                className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                role="menuitem"
                onClick={() => handleSubItemClick(subItem.sectionId)}
              >
                {subItem.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

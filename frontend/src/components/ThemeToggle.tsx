import React from 'react';
import useStore from '../store';
import Icon from './Icon';
import { mdiWhiteBalanceSunny, mdiWeatherNight } from '@mdi/js';

const ThemeToggle: React.FC = () => {
  const { theme, toggleTheme } = useStore();

  return (
    <button
      onClick={toggleTheme}
      className="p-2 rounded-full bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-600 transition-all duration-300 ease-in-out transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-white dark:focus:ring-offset-gray-800 focus:ring-blue-500 shadow-md hover:shadow-lg relative w-10 h-10 flex items-center justify-center"
      aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
    >
      <div className="relative w-6 h-6">
        {/* Sun icon - visible in light mode */}
        <Icon 
          path={mdiWhiteBalanceSunny} 
          size={1.2} 
          className={`absolute inset-0 transition-all duration-500 ease-in-out ${
            theme === 'light' 
              ? 'opacity-100 scale-100 rotate-0' 
              : 'opacity-0 scale-75 -rotate-90'
          }`} 
        />
        {/* Moon icon - visible in dark mode */}
        <Icon 
          path={mdiWeatherNight} 
          size={1.2} 
          className={`absolute inset-0 transition-all duration-500 ease-in-out ${
            theme === 'dark' 
              ? 'opacity-100 scale-100 rotate-0' 
              : 'opacity-0 scale-75 rotate-90'
          }`} 
        />
      </div>
    </button>
  );
};

export default ThemeToggle;
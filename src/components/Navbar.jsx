import { useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';
import { Moon, Sun, Bell, Menu, Search } from 'lucide-react';
import { useSelector } from 'react-redux';
import { selectAuth } from '../store/authSlice';

const Navbar = ({ onMenuClick }) => {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const { user } = useSelector(selectAuth);

  return (
    <header className="h-16 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between px-4 sm:px-6 sticky top-0 z-20">
      {/* Left section */}
      <div className="flex items-center gap-4">
        <button 
          onClick={onMenuClick}
          className="p-2 text-gray-500 hover:bg-gray-100 rounded-lg dark:text-gray-400 dark:hover:bg-gray-700 md:hidden"
        >
          <Menu size={20} />
        </button>
        
        <div className="hidden sm:flex items-center max-w-md w-full ml-4">
          <div className="relative w-full">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-gray-400">
              <Search size={18} />
            </div>
            <input 
              type="text" 
              className="bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 text-sm rounded-lg focus:ring-primary-500 focus:border-primary-500 block w-full pl-10 p-2 dark:text-white" 
              placeholder="Search transactions, users..." 
            />
          </div>
        </div>
      </div>

      {/* Right section */}
      <div className="flex items-center gap-3">
        {/* Dark Mode Toggle */}
        <button
          onClick={toggleTheme}
          className="p-2 text-gray-500 hover:bg-gray-100 rounded-lg dark:text-gray-400 dark:hover:bg-gray-700 transition"
          aria-label="Toggle Dark Mode"
        >
          {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
        </button>

        {/* Notifications */}
        <button className="p-2 text-gray-500 hover:bg-gray-100 rounded-lg dark:text-gray-400 dark:hover:bg-gray-700 transition relative">
          <Bell size={20} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white dark:border-gray-800"></span>
        </button>

        {/* Profile */}
        <div className="flex items-center gap-3 ml-2 border-l border-gray-200 dark:border-gray-700 pl-4">
          <img 
            src={user?.avatar || "https://i.pravatar.cc/150"} 
            alt="Profile" 
            className="w-8 h-8 rounded-full border border-gray-200 dark:border-gray-700 object-cover" 
          />
          <div className="hidden md:block text-sm">
            <div className="font-medium text-gray-900 dark:text-white">{user?.name || "User"}</div>
            <div className="text-xs text-gray-500 dark:text-gray-400 capitalize">{user?.role || "user"}</div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;

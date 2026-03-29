import { useDispatch } from 'react-redux';
import { login } from '../store/authSlice';
import { useNavigate } from 'react-router-dom';
import { useState, useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';
import { Moon, Sun } from 'lucide-react';

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [role, setRole] = useState('user');
  const [isLoginView, setIsLoginView] = useState(true);
  const [fullName, setFullName] = useState('');
  
  const { theme, toggleTheme } = useContext(ThemeContext);

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(login({
      user: {
        name: !isLoginView ? fullName || 'New User' : (role === 'admin' ? 'Admin User' : 'Standard User'),
        email: role === 'admin' ? 'admin@iserveu.com' : 'user@example.com',
        avatar: role === 'admin' ? 'https://i.pravatar.cc/150?u=admin' : 'https://i.pravatar.cc/150?u=user',
      },
      role
    }));
    navigate('/dashboard');
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 dark:bg-gray-900 border-none relative px-4">
      {/* Dark mode toggle absolute positioned */}
      <button
        onClick={toggleTheme}
        className="absolute top-6 right-6 p-3 bg-white dark:bg-gray-800 shadow-md text-gray-500 hover:bg-gray-100 rounded-full dark:text-gray-400 dark:hover:bg-gray-700 transition"
        aria-label="Toggle Dark Mode"
      >
        {theme === 'light' ? <Moon size={24} /> : <Sun size={24} />}
      </button>

      <div className="w-full max-w-md bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden animate-fade-in-up">
        {/* Header styling */}
        <div className="bg-primary-600 px-6 py-8 text-center rounded-t-2xl m-2">
          <div className="flex items-center justify-center gap-2 text-white font-bold text-3xl tracking-tight mb-2">
            <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center text-primary-600">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-zap"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
            </div>
            NexusPay
          </div>
          <p className="text-primary-100 text-sm">
            {isLoginView ? 'Secure Payment Gateway Authentication' : 'Create your secure account'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="px-8 py-8 space-y-5">
          <div className="space-y-4">
            {!isLoginView && (
              <div className="animate-fade-in">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Full Name</label>
                <input
                  type="text"
                  placeholder="John Doe"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all dark:text-white"
                  required={!isLoginView}
                />
              </div>
            )}
            
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email</label>
              <input
                type="email"
                defaultValue={isLoginView ? "demo@iserveu.com" : ""}
                placeholder="you@example.com"
                className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all dark:text-white"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Password</label>
              <input
                type="password"
                defaultValue={isLoginView ? "password123" : ""}
                placeholder="••••••••"
                className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all dark:text-white"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Account Role</label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all dark:text-white"
              >
                <option value="user">Retailer / User</option>
                <option value="admin">Platform Administrator</option>
              </select>
            </div>
          </div>

          {isLoginView && (
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <input type="checkbox" className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded" />
                <label className="ml-2 block text-sm text-gray-700 dark:text-gray-300">Remember me</label>
              </div>
              <a href="#" className="font-medium text-sm text-primary-600 hover:text-primary-500 dark:text-primary-400">Forgot password?</a>
            </div>
          )}

          <button type="submit" className="w-full py-3 px-4 mt-2 bg-primary-600 hover:bg-primary-700 text-white font-medium rounded-xl shadow-lg shadow-primary-600/30 dark:shadow-none transition-colors">
            {isLoginView ? 'Sign In' : 'Create Account'}
          </button>
          
          <div className="text-center mt-4">
            <button 
              type="button" 
              onClick={() => setIsLoginView(!isLoginView)}
              className="text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 transition"
            >
              {isLoginView ? "Don't have an account? Sign up" : "Already have an account? Sign in"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;

import { useSelector } from 'react-redux';
import { selectAuth } from '../store/authSlice';
import { Camera, Mail, Phone, MapPin, Building } from 'lucide-react';

const Profile = () => {
  const { user, role } = useSelector(selectAuth);

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Account Settings</h1>
      
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
        {/* Cover Image */}
        <div className="h-32 bg-gradient-to-r from-primary-400 to-primary-600 relative" />
        
        {/* Profile Info */}
        <div className="px-6 sm:px-10 pb-8 relative -top-12">
          <div className="flex flex-col sm:flex-row gap-6 items-start sm:items-end mb-6">
            <div className="relative group">
              <img 
                src={user?.avatar} 
                alt="Profile avatar" 
                className="w-24 h-24 rounded-full border-4 border-white dark:border-gray-800 bg-white object-cover"
              />
              <button className="absolute bottom-0 right-0 p-1.5 bg-gray-100 dark:bg-gray-700 rounded-full border-2 border-white dark:border-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 transition">
                <Camera size={16} />
              </button>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{user?.name}</h2>
              <div className="flex gap-2 items-center mt-1">
                <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-primary-100 text-primary-700 dark:bg-primary-900/30 dark:text-primary-400 uppercase tracking-wider">
                  {role} PLATFORM
                </span>
                <span className="text-sm text-green-600 dark:text-green-400 font-medium">Verified Account</span>
              </div>
            </div>
            <div className="sm:mx-auto" />
            <button className="px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white font-medium rounded-lg transition shadow-sm">
              Save Changes
            </button>
          </div>

          {/* Form */}
          <div className="grid md:grid-cols-2 gap-6 mt-8">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Full Name</label>
                <input type="text" defaultValue={user?.name} className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all dark:text-white" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 flex items-center gap-1.5"><Mail size={16} /> Email Address</label>
                <input type="email" defaultValue={user?.email} className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all dark:text-white" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 flex items-center gap-1.5"><Phone size={16} /> Phone Number</label>
                <input type="tel" defaultValue="+1 (555) 123-4567" className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all dark:text-white" />
              </div>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 flex items-center gap-1.5"><Building size={16} /> Company</label>
                <input type="text" defaultValue="TechNova Inc." className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all dark:text-white" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 flex items-center gap-1.5"><MapPin size={16} /> Address</label>
                <textarea rows="4" defaultValue="123 Innovation Drive&#13;&#10;San Francisco, CA 94103" className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all dark:text-white resize-none" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;

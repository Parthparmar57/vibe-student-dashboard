
import React from 'react';
import { motion } from 'framer-motion';
import { 
  LayoutDashboard, 
  MessageSquare, 
  User, 
  FileUser,
  LogOut,
  ChevronRight
} from 'lucide-react';
import { MenuItem, UserProfile } from '../types';

const menuItems: MenuItem[] = [
  { id: 'posts', label: 'Community Posts', icon: MessageSquare },
  { id: 'taskmania', label: 'TaskMania', icon: LayoutDashboard },
  { id: 'profile', label: 'Profile', icon: User },
  { id: 'virtual-cv', label: 'Virtual CV', icon: FileUser },
];

interface SidebarProps {
  user: UserProfile;
  activeView: string;
  onNavigate: (id: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ user, activeView, onNavigate }) => {
  return (
    <aside className="fixed left-0 top-0 h-screen w-96 p-6 hidden lg:block z-50">
      <motion.div 
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="h-full bg-white/70 backdrop-blur-xl border border-white/40 rounded-[2.5rem] shadow-2xl flex flex-col overflow-hidden"
      >
        {/* User Profile Section */}
        <div className="p-8 border-b border-gray-100/50">
          <motion.div 
            whileHover={{ scale: 1.02 }}
            onClick={() => onNavigate('profile')}
            className="flex items-center gap-4 cursor-pointer"
          >
            <div className="relative">
              <img 
                src={user.avatar} 
                alt={user.name} 
                className="w-16 h-16 rounded-2xl object-cover ring-2 ring-orange-500/20 shadow-lg"
              />
              <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></div>
            </div>
            <div>
              <h3 className="font-bold text-gray-800 text-xl leading-tight">{user.name}</h3>
              <span className="text-xs font-semibold text-orange-600 bg-orange-100/50 px-2 py-0.5 rounded-full uppercase tracking-wider">
                {user.role}
              </span>
            </div>
          </motion.div>
        </div>

        {/* Navigation Menu */}
        <nav className="flex-1 px-4 py-8 space-y-2 overflow-y-auto">
          {menuItems.map((item) => (
            <motion.div
              key={item.id}
              whileHover={{ x: 5 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onNavigate(item.id)}
              className={`
                group flex items-center gap-4 px-6 py-4 rounded-2xl transition-all duration-300 cursor-pointer relative
                ${activeView === item.id 
                  ? 'bg-orange-600 text-white shadow-lg shadow-orange-200' 
                  : 'text-gray-500 hover:bg-orange-50 hover:text-orange-600'}
              `}
            >
              <item.icon size={22} strokeWidth={activeView === item.id ? 2.5 : 2} />
              <span className="font-bold text-[1rem] flex-1">{item.label}</span>
              {activeView === item.id && (
                <motion.div 
                  layoutId="sidebar-dot"
                  className="absolute right-5 w-2 h-2 bg-white rounded-full" 
                />
              )}
              {activeView !== item.id && (
                <ChevronRight size={16} className="opacity-0 group-hover:opacity-100 transition-opacity" />
              )}
            </motion.div>
          ))}
        </nav>

        {/* Logout Section */}
        <div className="p-6 border-t border-gray-100/50">
          <motion.button
            whileHover={{ x: 5, backgroundColor: 'rgba(239, 68, 68, 0.05)' }}
            className="w-full flex items-center gap-4 px-6 py-4 rounded-2xl text-red-500 font-bold transition-all duration-300"
          >
            <LogOut size={22} />
            <span>Logout</span>
          </motion.button>
        </div>
      </motion.div>
    </aside>
  );
};

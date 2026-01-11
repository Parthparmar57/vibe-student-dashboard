
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Search, Filter, LayoutDashboard, User, MessageSquare, FileUser } from 'lucide-react';
import { Sidebar } from './components/Sidebar';
import { PostCard } from './components/PostCard';
import { Background3D } from './components/Background3D';
import { CreatePostModal } from './components/CreatePostModal';
import { ProfileView } from './components/ProfileView';
import { VirtualCVView } from './components/VirtualCVView';
import { UserProfile, Post } from './types';

const currentUser: UserProfile = {
  name: "Parmar Parth",
  role: "student",
  avatar: "https://picsum.photos/seed/parth/200"
};

const mockPosts: Post[] = [
  {
    id: "1",
    author: {
      name: "Derrick nkuzana",
      role: "student",
      avatar: "https://picsum.photos/seed/derrick/200"
    },
    tag: "Doubt / Knowledge",
    title: "virtual interview",
    content: "Just finished my first virtual interview! It was a bit nerve-wracking but exciting. Anyone has tips for follow-up emails? The VIBE community has always been so supportive of my journey.",
    timestamp: "2 hours ago",
    vibeCount: 124,
    commentCount: 42,
    shareCount: 12
  },
  {
    id: "2",
    author: {
      name: "Sarah Jenkins",
      role: "student",
      avatar: "https://picsum.photos/seed/sarah/200"
    },
    tag: "Knowledge",
    title: "Mastering React Hooks",
    content: "Sharing my latest blog post about mastering advanced React hooks like useMemo and useCallback. Let's build more efficient apps together! VIBE is where the magic happens.",
    timestamp: "5 hours ago",
    vibeCount: 89,
    commentCount: 15,
    shareCount: 5
  },
  {
    id: "3",
    author: {
      name: "Liam O'Connor",
      role: "student",
      avatar: "https://picsum.photos/seed/liam/200"
    },
    tag: "Inspiration",
    title: "Night Coding",
    content: "There is something about the silence of 3 AM and the glow of the monitor that makes coding feel like meditation. Who else is part of the late-night club?",
    timestamp: "8 hours ago",
    vibeCount: 256,
    commentCount: 78,
    shareCount: 30
  }
];

const tabs = ["Trending", "Latest", "Following"];

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState("Trending");
  const [activeView, setActiveView] = useState("posts");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleNavigate = (id: string) => {
    setActiveView(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen">
      <Background3D />
      <Sidebar 
        user={currentUser} 
        activeView={activeView} 
        onNavigate={handleNavigate} 
      />

      <main className="lg:pl-96 min-h-screen">
        <div className="max-w-6xl mx-auto px-6 py-12 pb-32">
          
          <AnimatePresence mode="wait">
            {activeView === 'posts' && (
              <motion.div
                key="posts-view"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="max-w-4xl mx-auto"
              >
                {/* Header Section */}
                <header className="mb-12">
                  <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center justify-between mb-2"
                  >
                    <h1 className="text-4xl font-black text-gray-900 tracking-tight">Community Posts</h1>
                    <div className="flex gap-2">
                      <button className="p-3 bg-white/50 backdrop-blur hover:bg-white rounded-2xl shadow-sm border border-white transition-all">
                        <Search size={20} className="text-gray-400" />
                      </button>
                      <button className="p-3 bg-white/50 backdrop-blur hover:bg-white rounded-2xl shadow-sm border border-white transition-all">
                        <Filter size={20} className="text-gray-400" />
                      </button>
                    </div>
                  </motion.div>
                  <motion.div 
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="h-1.5 w-32 bg-gradient-to-r from-orange-600 to-amber-400 rounded-full origin-left"
                  />
                </header>

                {/* Create Post Section */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="mb-12"
                >
                  <div className="bg-white/80 backdrop-blur-xl p-4 rounded-[2.5rem] shadow-xl shadow-slate-200/50 border border-white flex items-center gap-4 hover:scale-[1.01] transition-transform duration-300 group">
                    <motion.button 
                      whileHover={{ scale: 1.1, rotate: 90 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => setIsModalOpen(true)}
                      className="w-14 h-14 rounded-2xl bg-orange-50 text-orange-600 flex items-center justify-center transition-colors group-hover:bg-orange-600 group-hover:text-white shadow-sm cursor-pointer"
                    >
                      <Plus size={24} />
                    </motion.button>
                    <div 
                      onClick={() => setIsModalOpen(true)}
                      className="flex-1 text-lg font-medium text-gray-400 py-4 cursor-text"
                    >
                      Share something inspiring!
                    </div>
                    <motion.button 
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => setIsModalOpen(true)}
                      className="w-14 h-14 rounded-2xl bg-orange-600 text-white flex items-center justify-center shadow-lg shadow-orange-200"
                    >
                      <Plus size={24} />
                    </motion.button>
                  </div>
                </motion.div>

                {/* Tabs Section */}
                <div className="mb-8 flex items-center justify-between">
                  <div className="flex bg-white/60 backdrop-blur-md p-1.5 rounded-2xl border border-white shadow-sm">
                    {tabs.map((tab) => (
                      <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`
                          relative px-8 py-2.5 rounded-xl text-sm font-bold transition-all duration-300
                          ${activeTab === tab ? 'text-orange-600' : 'text-gray-400 hover:text-gray-600'}
                        `}
                      >
                        {activeTab === tab && (
                          <motion.div
                            layoutId="active-tab"
                            className="absolute inset-0 bg-white shadow-sm border border-gray-100/50 rounded-xl"
                            transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                          />
                        )}
                        <span className="relative z-10">{tab}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Posts Feed */}
                <div className="space-y-8">
                  <AnimatePresence mode="popLayout">
                    {mockPosts.map((post, index) => (
                      <PostCard key={post.id} post={post} index={index} />
                    ))}
                  </AnimatePresence>
                </div>
              </motion.div>
            )}

            {activeView === 'profile' && (
              <motion.div
                key="profile-view"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="max-w-4xl mx-auto"
              >
                <ProfileView user={currentUser} />
              </motion.div>
            )}

            {activeView === 'virtual-cv' && (
              <motion.div
                key="cv-view"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
              >
                <VirtualCVView user={currentUser} />
              </motion.div>
            )}

            {!['posts', 'profile', 'virtual-cv'].includes(activeView) && (
              <motion.div
                key="empty-view"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col items-center justify-center py-20 text-center space-y-4"
              >
                <div className="w-24 h-24 rounded-full bg-orange-50 text-orange-600 flex items-center justify-center">
                  <LayoutDashboard size={48} />
                </div>
                <h2 className="text-2xl font-black text-gray-900">Module Under Development</h2>
                <p className="text-gray-500 font-medium">We're building something amazing for {activeView}!</p>
                <button 
                  onClick={() => setActiveView('posts')}
                  className="bg-orange-600 text-white px-8 py-3 rounded-2xl font-bold shadow-lg shadow-orange-200"
                >
                  Back to Community
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      {/* Create Post Modal */}
      <CreatePostModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />

      {/* Mobile Navigation */}
      <div className="lg:hidden fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] z-50">
        <div className="bg-white/80 backdrop-blur-2xl border border-white shadow-2xl rounded-3xl p-3 flex justify-around items-center">
          <button onClick={() => handleNavigate('posts')} className={`p-3 rounded-2xl transition-all ${activeView === 'posts' ? 'text-orange-600 bg-orange-50 shadow-inner' : 'text-gray-400'}`}><MessageSquare size={24} /></button>
          <button onClick={() => handleNavigate('taskmania')} className={`p-3 rounded-2xl transition-all ${activeView === 'taskmania' ? 'text-orange-600 bg-orange-50 shadow-inner' : 'text-gray-400'}`}><LayoutDashboard size={24} /></button>
          <button onClick={() => handleNavigate('profile')} className={`p-3 rounded-2xl transition-all ${activeView === 'profile' ? 'text-orange-600 bg-orange-50 shadow-inner' : 'text-gray-400'}`}><User size={24} /></button>
          <button onClick={() => handleNavigate('virtual-cv')} className={`p-3 rounded-2xl transition-all ${activeView === 'virtual-cv' ? 'text-orange-600 bg-orange-50 shadow-inner' : 'text-gray-400'}`}><FileUser size={24} /></button>
        </div>
      </div>
    </div>
  );
};

export default App;

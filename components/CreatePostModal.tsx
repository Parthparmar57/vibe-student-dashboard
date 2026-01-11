
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Image as ImageIcon, Send, ChevronDown } from 'lucide-react';

interface CreatePostModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CreatePostModal: React.FC<CreatePostModalProps> = ({ isOpen, onClose }) => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [tags, setTags] = useState("");
  const [category, setCategory] = useState("Doubt Sharing");

  const handleSubmit = () => {
    // Implement post submission logic here
    console.log({ title, content, tags, category });
    onClose();
  };

  const inputClasses = "w-full px-6 py-4 rounded-2xl border border-white/60 bg-white/40 backdrop-blur-md focus:bg-white/80 focus:border-orange-300 focus:ring-4 focus:ring-orange-500/10 outline-none transition-all text-gray-800 placeholder-gray-400 font-medium shadow-sm hover:bg-white/60";

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-900/30 backdrop-blur-sm z-[60]"
          />

          {/* Modal Container */}
          <div className="fixed inset-0 flex items-center justify-center p-4 z-[70] pointer-events-none">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="w-full max-w-2xl bg-white/90 backdrop-blur-2xl rounded-[2.5rem] shadow-2xl border border-white pointer-events-auto overflow-hidden flex flex-col"
            >
              {/* Top Section - "What's on your mind?" */}
              <div className="p-8 pb-2">
                <div className="flex items-center gap-4 bg-gray-50/50 rounded-full px-5 py-2.5 border border-gray-100/50 backdrop-blur-sm">
                  <div className="w-10 h-10 rounded-full bg-orange-500 flex items-center justify-center text-white shadow-lg shadow-orange-200 shrink-0">
                    <Plus size={22} />
                  </div>
                  <div className="flex-1 text-gray-500 font-bold text-lg">
                    Create New Post
                  </div>
                  <button 
                    onClick={onClose}
                    className="p-1.5 hover:bg-gray-100 rounded-full text-gray-400 transition-colors"
                  >
                    <X size={22} />
                  </button>
                </div>
              </div>

              {/* Form Fields */}
              <div className="p-8 space-y-5 overflow-y-auto max-h-[70vh]">
                {/* Title Input */}
                <div className="space-y-2">
                  <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">Title</label>
                  <input 
                    type="text" 
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Title..." 
                    className={inputClasses}
                  />
                </div>

                {/* Content Textarea */}
                <div className="space-y-2">
                  <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">Content</label>
                  <textarea 
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder="Share something with the community..." 
                    rows={5}
                    className={`${inputClasses} resize-none`}
                  />
                </div>

                {/* Tags Input */}
                <div className="space-y-2">
                  <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">Tags</label>
                  <input 
                    type="text" 
                    value={tags}
                    onChange={(e) => setTags(e.target.value)}
                    placeholder="Tags (comma separated)" 
                    className={inputClasses}
                  />
                </div>

                {/* Category Dropdown */}
                <div className="space-y-2">
                  <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">Category</label>
                  <div className="relative">
                    <select 
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className={`${inputClasses} appearance-none cursor-pointer pr-12`}
                    >
                      <option>Doubt Sharing</option>
                      <option>Knowledge Base</option>
                      <option>Inspiration</option>
                      <option>Event Announcement</option>
                    </select>
                    <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                      <ChevronDown size={20} />
                    </div>
                  </div>
                </div>
              </div>

              {/* Footer Actions */}
              <div className="p-8 pt-4 border-t border-gray-100 bg-gray-50/50 flex items-center justify-between">
                <motion.button 
                  whileHover={{ x: 5 }}
                  className="flex items-center gap-2 text-gray-500 hover:text-orange-600 font-bold transition-colors px-4 py-2 rounded-xl hover:bg-orange-50"
                >
                  <ImageIcon size={22} />
                  <span>Add Image</span>
                </motion.button>
                
                <div className="flex items-center gap-4">
                  <button 
                    onClick={onClose}
                    className="px-6 py-3 rounded-2xl font-bold text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    Cancel
                  </button>
                  <motion.button 
                    whileHover={{ scale: 1.05, translateY: -2 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleSubmit}
                    className="flex items-center gap-3 bg-orange-600 text-white px-10 py-4 rounded-2xl font-black shadow-xl shadow-orange-200 hover:bg-orange-700 transition-all"
                  >
                    <span>Post Now</span>
                    <Send size={18} />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
};

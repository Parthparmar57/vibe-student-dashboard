
import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { MessageCircle, Share2, MoreVertical } from 'lucide-react';
import { Post } from '../types';

export const PostCard: React.FC<{ post: Post; index: number }> = ({ post, index }) => {
  const [isLiked, setIsLiked] = useState(false);
  const [vibeCount, setVibeCount] = useState(post.vibeCount);
  
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;

    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const handleLike = () => {
    setIsLiked(!isLiked);
    setVibeCount(prev => isLiked ? prev - 1 : prev + 1);
  };

  // Rock/Metal Hand Icon Component
  const RockHandIcon = ({ size = 20, className = "" }) => (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      className={className}
    >
      <path 
        d="M8 2C7.45 2 7 2.45 7 3V11C7 11.55 7.45 12 8 12S9 11.55 9 11V3C9 2.45 8.55 2 8 2Z" 
        fill="currentColor"
      />
      <path 
        d="M12 4C11.45 4 11 4.45 11 5V11C11 11.55 11.45 12 12 12S13 11.55 13 11V5C13 4.45 12.55 4 12 4Z" 
        fill="currentColor"
      />
      <path 
        d="M16 6C15.45 6 15 6.45 15 7V11C15 11.55 15.45 12 16 12S17 11.55 17 11V7C17 6.45 16.55 6 16 6Z" 
        fill="currentColor"
      />
      <path 
        d="M4 8C3.45 8 3 8.45 3 9V11C3 11.55 3.45 12 4 12S5 11.55 5 11V9C5 8.45 4.55 8 4 8Z" 
        fill="currentColor"
      />
      <path 
        d="M20 10C19.45 10 19 10.45 19 11V13C19 13.55 19.45 14 20 14S21 13.55 21 13V11C21 10.45 20.55 10 20 10Z" 
        fill="currentColor"
      />
      <path 
        d="M3 13C3 16.31 5.69 19 9 19H15C18.31 19 21 16.31 21 13V11H19V13C19 15.21 17.21 17 15 17H9C6.79 17 5 15.21 5 13V11H3V13Z" 
        fill="currentColor"
      />
    </svg>
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className="group relative bg-white/80 backdrop-blur-md rounded-[2rem] p-8 shadow-xl shadow-slate-200/50 border border-white transition-all duration-500 hover:shadow-2xl hover:shadow-orange-200/40"
    >
      {/* Post Header */}
      <div className="flex items-start justify-between mb-6">
        <div className="flex items-center gap-4">
          <div className="relative">
            <motion.img 
              whileHover={{ scale: 1.1 }}
              src={post.author.avatar} 
              alt={post.author.name} 
              className="w-14 h-14 rounded-2xl object-cover ring-2 ring-orange-100 shadow-md"
            />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h4 className="font-bold text-gray-800 text-lg leading-tight">{post.author.name}</h4>
              <span className="text-[10px] font-bold text-orange-500 bg-orange-50 px-2 py-0.5 rounded-full uppercase tracking-tighter ring-1 ring-orange-100">
                {post.author.role}
              </span>
            </div>
            <p className="text-xs text-gray-400 font-medium mt-0.5">{post.timestamp}</p>
          </div>
        </div>
        <button className="text-gray-300 hover:text-gray-500 transition-colors p-2 hover:bg-gray-50 rounded-full">
          <MoreVertical size={20} />
        </button>
      </div>

      {/* Post Body */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-amber-50 text-amber-600 border border-amber-100 animate-pulse">
            {post.tag}
          </span>
        </div>
        <h2 className="text-xl font-extrabold text-gray-900 leading-snug group-hover:text-orange-600 transition-colors italic">
          "{post.title}"
        </h2>
        <p className="text-gray-600 leading-relaxed text-[0.95rem]">
          {post.content}
        </p>
      </div>

      {/* Actions */}
      <div className="mt-8 pt-6 border-t border-gray-100 flex items-center gap-8">
        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleLike}
          className={`flex items-center gap-2.5 transition-colors font-semibold text-sm group/btn ${
            isLiked 
              ? 'text-orange-600' 
              : 'text-gray-500 hover:text-orange-600'
          }`}
        >
          <motion.div 
            className={`p-2 rounded-xl transition-colors ${
              isLiked 
                ? 'bg-orange-100' 
                : 'group-hover/btn:bg-orange-50'
            }`}
            animate={isLiked ? { rotate: [0, -10, 10, -5, 5, 0] } : {}}
            transition={{ duration: 0.5 }}
          >
            <RockHandIcon size={20} />
          </motion.div>
          <span>{vibeCount} vibe{vibeCount !== 1 ? 's' : ''}</span>
        </motion.button>

        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center gap-2.5 text-gray-500 hover:text-orange-600 transition-colors font-semibold text-sm group/btn"
        >
          <div className="p-2 rounded-xl group-hover/btn:bg-orange-50 transition-colors">
            <MessageCircle size={20} />
          </div>
          <span>{post.commentCount}</span>
        </motion.button>

        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center gap-2.5 text-gray-500 hover:text-blue-500 transition-colors font-semibold text-sm group/btn ml-auto"
        >
          <div className="p-2 rounded-xl group-hover/btn:bg-blue-50 transition-colors">
            <Share2 size={18} />
          </div>
          <span className="hidden sm:inline">Share</span>
        </motion.button>
      </div>
    </motion.div>
  );
};

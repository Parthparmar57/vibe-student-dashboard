
export interface UserProfile {
  name: string;
  role: 'student' | 'mentor' | 'admin';
  avatar: string;
  email?: string;
  dob?: string;
  phone?: string;
  college?: string;
  degree?: string;
  branch?: string;
  year?: string;
  completionPercentage?: number;
}

export interface MenuItem {
  id: string;
  label: string;
  icon: any;
  active?: boolean;
}

export interface Internship {
  id: string;
  company: string;
  role: string;
  appliedDate: string;
  status: 'applied' | 'task' | 'submitted' | 'interview' | 'offer' | 'rejected';
}

export interface Skill {
  name: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  score: number;
  verified: boolean;
  category: 'Technical' | 'Tools' | 'Soft Skills';
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  duration: string;
  description: string;
  type: 'Internship' | 'Freelance' | 'Campus Role';
  verified: boolean;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  skills: string[];
  impact: string;
  thumbnail: string;
}

export interface Post {
  id: string;
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  tag: string;
  title: string;
  content: string;
  timestamp: string;
  vibeCount: number;
  commentCount: number;
  shareCount: number;
}

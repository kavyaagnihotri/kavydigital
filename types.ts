
export interface Project {
  id: string;
  title: string;
  description: string;
  problem: string;
  solution: string;
  techStack: string[];
  metrics?: string;
  link?: string;
  imageUrl: string;
}

export interface Skill {
  name: string;
  category: 'AI' | 'Dev' | 'Product' | 'Growth';
  icon: string;
}

export interface Stat {
  label: string;
  value: string;
  description: string;
}

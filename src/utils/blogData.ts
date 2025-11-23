import type { BlogPost } from '../types/blogPost';

export const getBlogPosts = (): BlogPost[] => {
  return [
    {
      id: '1',
      title: 'Getting Started with React Hooks',
      excerpt: 'Learn the fundamentals of React Hooks and how they can simplify your component logic.',
      content: 'Full content here...',
      author: 'Deva',
      publishedDate: new Date('2024-01-15'),
      category: 'React',
      readTime: 5,
    },
    {
      id: '2',
      title: 'Mastering TypeScript in React',
      excerpt: 'A comprehensive guide to using TypeScript effectively in React applications.',
      content: 'Full content here...',
      author: 'Deva',
      publishedDate: new Date('2024-02-20'),
      category: 'TypeScript',
      readTime: 8,
    },
    {
      id: '3',
      title: 'Building Accessible Web Applications',
      excerpt: 'Best practices for creating web applications that are accessible to everyone.',
      content: 'Full content here...',
      author: 'Deva',
      publishedDate: new Date('2024-03-10'),
      category: 'Accessibility',
      readTime: 6,
    },
    {
      id: '4',
      title: 'Tailwind CSS: Utility-First Styling',
      excerpt: 'Discover how Tailwind CSS can speed up your development workflow.',
      content: 'Full content here...',
      author: 'Deva',
      publishedDate: new Date('2024-04-05'),
      category: 'CSS',
      readTime: 7,
    },
  ];
};


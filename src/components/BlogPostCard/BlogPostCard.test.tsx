import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { BlogPostCard } from './BlogPostCard';
import type { BlogPost } from '../../types/blogPost';

const mockPost: BlogPost = {
  id: '1',
  title: 'Test Blog Post',
  excerpt: 'This is a test excerpt for the blog post.',
  content: 'Full content here...',
  author: 'Deva',
  publishedDate: new Date('2024-01-15'),
  category: 'React',
  readTime: 5,
};

describe('BlogPostCard', () => {
  it('renders the post title', () => {
    render(<BlogPostCard post={mockPost} />);
    const title = screen.getByText('Test Blog Post');
    expect(title).toBeInTheDocument();
  });

  it('renders the post excerpt', () => {
    render(<BlogPostCard post={mockPost} />);
    const excerpt = screen.getByText('This is a test excerpt for the blog post.');
    expect(excerpt).toBeInTheDocument();
  });

  it('renders the post category', () => {
    render(<BlogPostCard post={mockPost} />);
    const category = screen.getByText('React');
    expect(category).toBeInTheDocument();
  });

  it('renders the author name', () => {
    render(<BlogPostCard post={mockPost} />);
    const author = screen.getByText(/By Deva/);
    expect(author).toBeInTheDocument();
  });

  it('renders the read time', () => {
    render(<BlogPostCard post={mockPost} />);
    const readTime = screen.getByText('5 min read');
    expect(readTime).toBeInTheDocument();
  });

  it('has proper semantic HTML structure', () => {
    const { container } = render(<BlogPostCard post={mockPost} />);
    const article = container.querySelector('article');
    expect(article).toBeInTheDocument();
  });

  it('has accessible title with id', () => {
    render(<BlogPostCard post={mockPost} />);
    const title = screen.getByRole('heading', { level: 2 });
    expect(title).toHaveAttribute('id', 'post-title-1');
  });

  it('renders formatted date', () => {
    render(<BlogPostCard post={mockPost} />);
    const date = screen.getByText('January 15, 2024');
    expect(date).toBeInTheDocument();
  });

  it('handles different post data correctly', () => {
    const differentPost: BlogPost = {
      id: '2',
      title: 'Another Post',
      excerpt: 'Different excerpt',
      content: 'Content',
      author: 'John',
      publishedDate: new Date('2024-02-20'),
      category: 'TypeScript',
      readTime: 10,
    };
    render(<BlogPostCard post={differentPost} />);
    expect(screen.getByText('Another Post')).toBeInTheDocument();
    expect(screen.getByText('TypeScript')).toBeInTheDocument();
    expect(screen.getByText('10 min read')).toBeInTheDocument();
  });
});


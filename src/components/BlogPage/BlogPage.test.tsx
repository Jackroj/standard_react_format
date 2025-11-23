import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { BlogPage } from './BlogPage';

describe('BlogPage', () => {
  it('renders the blog header', () => {
    render(<BlogPage />);
    const title = screen.getByText("Deva's Blog");
    expect(title).toBeInTheDocument();
  });

  it('renders blog posts', () => {
    render(<BlogPage />);
    expect(screen.getByText('Getting Started with React Hooks')).toBeInTheDocument();
    expect(screen.getByText('Mastering TypeScript in React')).toBeInTheDocument();
  });

  it('renders all blog posts from data', () => {
    render(<BlogPage />);
    const posts = [
      'Getting Started with React Hooks',
      'Mastering TypeScript in React',
      'Building Accessible Web Applications',
      'Tailwind CSS: Utility-First Styling',
    ];
    posts.forEach((postTitle) => {
      expect(screen.getByText(postTitle)).toBeInTheDocument();
    });
  });

  it('has proper semantic HTML structure', () => {
    const { container } = render(<BlogPage />);
    const main = container.querySelector('main');
    expect(main).toBeInTheDocument();
  });

  it('renders the footer', () => {
    render(<BlogPage />);
    const currentYear = new Date().getFullYear();
    const copyright = screen.getByText(
      new RegExp(`© ${currentYear} Deva's Blog`),
    );
    expect(copyright).toBeInTheDocument();
  });

  it('has accessible section with aria-label', () => {
    render(<BlogPage />);
    const section = screen.getByLabelText('Blog posts');
    expect(section).toBeInTheDocument();
  });
});


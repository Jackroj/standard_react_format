import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { BlogHeader } from './BlogHeader';

describe('BlogHeader', () => {
  it('renders the blog title', () => {
    render(<BlogHeader />);
    const title = screen.getByText("Deva's Blog");
    expect(title).toBeInTheDocument();
  });

  it('renders the blog subtitle', () => {
    render(<BlogHeader />);
    const subtitle = screen.getByText(
      'Thoughts, tutorials, and insights on web development',
    );
    expect(subtitle).toBeInTheDocument();
  });

  it('has proper semantic HTML structure', () => {
    const { container } = render(<BlogHeader />);
    const header = container.querySelector('header');
    expect(header).toBeInTheDocument();
  });

  it('has accessible title with id', () => {
    render(<BlogHeader />);
    const title = screen.getByRole('heading', { level: 1 });
    expect(title).toHaveAttribute('id', 'blog-title');
  });
});


import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { BlogFooter } from './BlogFooter';

describe('BlogFooter', () => {
  it('renders the copyright text with current year', () => {
    render(<BlogFooter />);
    const currentYear = new Date().getFullYear();
    const copyright = screen.getByText(
      new RegExp(`© ${currentYear} Deva's Blog`),
    );
    expect(copyright).toBeInTheDocument();
  });

  it('renders footer navigation links', () => {
    render(<BlogFooter />);
    expect(screen.getByText('About')).toBeInTheDocument();
    expect(screen.getByText('Contact')).toBeInTheDocument();
    expect(screen.getByText('Privacy')).toBeInTheDocument();
  });

  it('has proper semantic HTML structure', () => {
    const { container } = render(<BlogFooter />);
    const footer = container.querySelector('footer');
    expect(footer).toBeInTheDocument();
  });

  it('has accessible navigation with aria-label', () => {
    render(<BlogFooter />);
    const nav = screen.getByLabelText('Footer navigation');
    expect(nav).toBeInTheDocument();
  });

  it('all links have proper aria-labels', () => {
    render(<BlogFooter />);
    expect(screen.getByLabelText('About')).toBeInTheDocument();
    expect(screen.getByLabelText('Contact')).toBeInTheDocument();
    expect(screen.getByLabelText('Privacy Policy')).toBeInTheDocument();
  });
});


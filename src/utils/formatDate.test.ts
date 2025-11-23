import { describe, it, expect } from 'vitest';
import { formatDate } from './formatDate';

describe('formatDate', () => {
  it('formats a date correctly', () => {
    const date = new Date('2024-01-15');
    const formatted = formatDate(date);
    expect(formatted).toBe('January 15, 2024');
  });

  it('formats different dates correctly', () => {
    const date1 = new Date('2024-02-20');
    expect(formatDate(date1)).toBe('February 20, 2024');

    const date2 = new Date('2024-12-25');
    expect(formatDate(date2)).toBe('December 25, 2024');
  });

  it('handles single digit days correctly', () => {
    const date = new Date('2024-03-05');
    const formatted = formatDate(date);
    expect(formatted).toBe('March 5, 2024');
  });

  it('handles different years correctly', () => {
    const date = new Date('2023-06-10');
    const formatted = formatDate(date);
    expect(formatted).toBe('June 10, 2023');
  });
});


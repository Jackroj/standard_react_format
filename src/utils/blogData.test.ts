import { describe, it, expect } from 'vitest';
import { getBlogPosts } from './blogData';
import type { BlogPost } from '../types/blogPost';

describe('blogData', () => {
  it('returns an array of blog posts', () => {
    const posts = getBlogPosts();
    expect(Array.isArray(posts)).toBe(true);
    expect(posts.length).toBeGreaterThan(0);
  });

  it('returns posts with all required fields', () => {
    const posts = getBlogPosts();
    posts.forEach((post: BlogPost) => {
      expect(post).toHaveProperty('id');
      expect(post).toHaveProperty('title');
      expect(post).toHaveProperty('excerpt');
      expect(post).toHaveProperty('content');
      expect(post).toHaveProperty('author');
      expect(post).toHaveProperty('publishedDate');
      expect(post).toHaveProperty('category');
      expect(post).toHaveProperty('readTime');
    });
  });

  it('returns posts with valid data types', () => {
    const posts = getBlogPosts();
    posts.forEach((post: BlogPost) => {
      expect(typeof post.id).toBe('string');
      expect(typeof post.title).toBe('string');
      expect(typeof post.excerpt).toBe('string');
      expect(typeof post.content).toBe('string');
      expect(typeof post.author).toBe('string');
      expect(post.publishedDate).toBeInstanceOf(Date);
      expect(typeof post.category).toBe('string');
      expect(typeof post.readTime).toBe('number');
    });
  });

  it('returns posts with unique IDs', () => {
    const posts = getBlogPosts();
    const ids = posts.map((post: BlogPost) => post.id);
    const uniqueIds = new Set(ids);
    expect(uniqueIds.size).toBe(ids.length);
  });

  it('returns posts with non-empty required fields', () => {
    const posts = getBlogPosts();
    posts.forEach((post: BlogPost) => {
      expect(post.id.length).toBeGreaterThan(0);
      expect(post.title.length).toBeGreaterThan(0);
      expect(post.excerpt.length).toBeGreaterThan(0);
      expect(post.author.length).toBeGreaterThan(0);
      expect(post.category.length).toBeGreaterThan(0);
      expect(post.readTime).toBeGreaterThan(0);
    });
  });
});


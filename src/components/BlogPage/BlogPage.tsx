import { useState } from 'react';
import { BlogHeader } from '../BlogHeader/BlogHeader';
import { BlogPostCard } from '../BlogPostCard/BlogPostCard';
import { BlogFooter } from '../BlogFooter/BlogFooter';
import { getBlogPosts } from '../../utils/blogData';
import type { BlogPost } from '../../types/blogPost';

export const BlogPage = () => {
  const [posts] = useState<BlogPost[]>(getBlogPosts());

  return (
    <>
      <BlogHeader />
      <main className="min-h-screen bg-gray-50 py-[3rem] px-[2rem]">
        <div className="max-w-[90%] mx-auto">
          <section aria-label="Blog posts">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[2rem]">
              {posts.map((post) => (
                <BlogPostCard key={post.id} post={post} />
              ))}
            </div>
          </section>
        </div>
      </main>
      <BlogFooter />
    </>
  );
};


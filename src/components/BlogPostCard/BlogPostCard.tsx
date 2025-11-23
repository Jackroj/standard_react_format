import type { BlogPost } from '../../types/blogPost';
import { formatDate } from '../../utils/formatDate';

interface BlogPostCardProps {
  post: BlogPost;
}

export const BlogPostCard = ({ post }: BlogPostCardProps) => {
  return (
    <article
      className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300"
      aria-labelledby={`post-title-${post.id}`}
    >
      <div className="p-[2rem]">
        <div className="mb-[1rem]">
          <span
            className="inline-block px-[1rem] py-[0.5rem] bg-blue-100 text-blue-800 rounded-full text-[0.875rem] font-semibold"
            aria-label={`Category: ${post.category}`}
          >
            {post.category}
          </span>
        </div>
        <h2
          id={`post-title-${post.id}`}
          className="text-[1.5rem] font-bold mb-[0.75rem] text-gray-900"
        >
          {post.title}
        </h2>
        <p className="text-[1rem] text-gray-600 mb-[1rem] leading-relaxed">
          {post.excerpt}
        </p>
        <div className="flex items-center justify-between text-[0.875rem] text-gray-500">
          <div className="flex items-center gap-[1rem]">
            <span aria-label={`Author: ${post.author}`}>
              By {post.author}
            </span>
            <span aria-hidden="true">•</span>
            <time dateTime={post.publishedDate.toISOString()}>
              {formatDate(post.publishedDate)}
            </time>
          </div>
          <span aria-label={`Reading time: ${post.readTime} minutes`}>
            {post.readTime} min read
          </span>
        </div>
      </div>
    </article>
  );
};


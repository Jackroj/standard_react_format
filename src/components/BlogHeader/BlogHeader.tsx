export const BlogHeader = () => {
  return (
    <header className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-[3rem] px-[2rem]">
      <div className="max-w-[90%] mx-auto">
        <h1 className="text-[2.5rem] font-bold mb-[0.5rem]" id="blog-title">
          Deva's Blog
        </h1>
        <p className="text-[1.125rem] opacity-90" aria-describedby="blog-title">
          Thoughts, tutorials, and insights on web development
        </p>
      </div>
    </header>
  );
};


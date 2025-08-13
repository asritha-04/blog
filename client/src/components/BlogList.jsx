import React, { useState } from 'react';
import { blogCategories } from '../assets/assets';
import BlogCard from './BlogCard';
import { useAppContext } from '../context/AppContext';

const BlogList = () => {
  const [active, setActive] = useState('All');
  const { blogs, input } = useAppContext();

  const filteredBlogs = () => {
    return blogs
      .filter((blog) =>
        input === '' ||
        blog.title.toLowerCase().includes(input.toLowerCase()) ||
        blog.category.toLowerCase().includes(input.toLowerCase())
      )
      .filter((blog) =>
        active === 'All' || blog.category.toLowerCase() === active.toLowerCase()
      );
  };

  return (
    <section className="mx-auto max-w-6xl px-4">
      {/* ---- Category pills ---- */}
      <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
        <button
          onClick={() => setActive('All')}
          className={`rounded-full px-4 py-2 text-sm font-medium transition transform hover:-translate-y-0.5
            ${active === 'All'
              ? 'bg-blue-500 text-white shadow-sm'
              : 'bg-gray-100 text-gray-700 hover:bg-blue-400 hover:text-white'
            }`}
        >
          All
        </button>

        {blogCategories
          .filter((cat) => cat.toLowerCase() !== 'all')
          .map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition transform hover:-translate-y-0.5
                ${active === cat
                  ? 'bg-blue-500 text-white shadow-sm'
                  : 'bg-gray-100 text-gray-700 hover:bg-blue-400 hover:text-white'
                }`}
            >
              {cat}
            </button>
          ))}
      </div>

      {/* ---- Blog cards ---- */}
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredBlogs().length ? (
          filteredBlogs().map((blog) => (
            <BlogCard key={blog._id} blog={blog} />
          ))
        ) : (
          <p className="text-center text-gray-600 col-span-full">
            No posts found for <span className="font-semibold">{active}</span>.
          </p>
        )}
      </div>
    </section>
  );
};

export default BlogList;

import React from 'react'
import { Link } from 'react-router-dom'

const BlogCard = ({ blog }) => {
  const { _id, title, description, category, image } = blog

  return (
    /* Link makes the entire card a clickable anchor */
    <Link
      to={`/blog/${_id}`}
      className="group relative flex flex-col overflow-hidden rounded-2xl
                 shadow-md transition hover:shadow-lg"
    >
      {/* Cover image */}
      <img
        src={image}
        alt={title}
        className="h-48 w-full object-cover transition-transform duration-300
                   group-hover:scale-105"
      />

      {/* Category chip */}
      <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1
                       text-xs font-semibold text-indigo-600 backdrop-blur-sm">
        {category}
      </span>

      {/* Text content */}
      <div className="flex flex-1 flex-col gap-2 px-5 py-4">
        <h5 className="text-lg font-bold text-gray-900 group-hover:underline">
          {title}
        </h5>
        <p className="text-sm text-gray-600" dangerouslySetInnerHTML={{"__html":description.slice(0, 80)}}>
        </p>
      </div>
    </Link>
  )
}

export default BlogCard

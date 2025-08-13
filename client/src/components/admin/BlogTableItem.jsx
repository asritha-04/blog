import React from 'react';
import { toast } from 'react-hot-toast';
import { useAppContext } from '../../context/AppContext';
import { Trash2, Eye, EyeOff } from 'lucide-react';

const BlogTableItem = ({ blog, fetchblogs, index }) => {
  const { axios } = useAppContext();

  const deleteBlog = async () => {
    const confirmDelete = window.confirm('Do you want to delete?');
    if (!confirmDelete) return;

    try {
      const { data } = await axios.post('/api/blog/delete', { id: blog._id });
      if (data.success) {
        toast.success(data.message);
        await fetchblogs();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  const togglePublish = async () => {
    try {
      const { data } = await axios.post('/api/blog/toggle-publish', { id: blog._id });
      if (data.success) {
        toast.success(data.message);
        await fetchblogs();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <tr className="text-sm text-gray-700 hover:bg-gray-50 transition-all duration-200">
      <td className="px-6 py-4 border-b font-medium">{blog.title}</td>
      <td className="px-6 py-4 border-b text-gray-500">
        {new Date(blog.createdAt).toLocaleDateString()}
      </td>
      <td className="px-6 py-4 border-b">
        <span
          className={`inline-block px-3 py-1 text-xs rounded-full font-semibold shadow-sm ${
            blog.isPublished
              ? 'bg-green-100 text-green-700'
              : 'bg-yellow-100 text-yellow-700'
          }`}
        >
          {blog.isPublished ? 'Published' : 'Draft'}
        </span>
      </td>
      <td className="px-6 py-4 border-b flex items-center gap-4">
        <button
          onClick={togglePublish}
          className={`flex items-center gap-1 text-sm font-medium transition hover:underline ${
            blog.isPublished
              ? 'text-red-600 hover:text-red-800'
              : 'text-green-600 hover:text-green-800'
          }`}
        >
          {blog.isPublished ? (
            <>
              <EyeOff size={16} />
              Unpublish
            </>
          ) : (
            <>
              <Eye size={16} />
              Publish
            </>
          )}
        </button>

        <button
          onClick={deleteBlog}
          className="flex items-center gap-1 text-sm font-medium text-gray-500 hover:text-red-700 transition hover:underline"
        >
          <Trash2 size={16} />
          Delete
        </button>
      </td>
    </tr>
  );
};

export default BlogTableItem;

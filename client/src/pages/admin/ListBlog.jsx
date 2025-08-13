import React, { useEffect, useState } from 'react';
import axios from 'axios'; // ✅ Make sure this is imported
import BlogTableItem from '../../components/admin/BlogTableItem';
import { toast } from 'react-hot-toast';
import { useAppContext } from '../../context/AppContext';

const ListBlog = () => {
  const [active, setActive] = useState('All');
  const [blogs, setBlogs] = useState([]);
  const { input } = useAppContext();

  // ✅ Move fetchBlogs outside useEffect to make it accessible in map
  const fetchBlogs = async () => {
    try {
      const { data } = await axios.get('/api/blog/all');
      console.log('Fetched blogs:', data); // 🔍 Debugging line
      if (data.success) {
        setBlogs(data.blogs);
      } else {
        toast.error('Failed to fetch blogs');
      }
    } catch (error) {
      console.error('Error fetching blogs:', error);
      toast.error('Something went wrong while fetching blogs');
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">All Blogs</h2>
      <div className="overflow-x-auto rounded-lg shadow">
        <table className="min-w-full bg-white border border-gray-200">
          <thead>
            <tr className="bg-gray-100 text-gray-700 text-left text-sm">
              <th className="px-4 py-3 border-b">Title</th>
              <th className="px-4 py-3 border-b">Date</th>
              <th className="px-4 py-3 border-b">Status</th>
              <th className="px-4 py-3 border-b">Action</th>
            </tr>
          </thead>
          <tbody>
            {blogs.length > 0 ? (
              blogs.map((blog, index) => (
                <BlogTableItem
                  key={blog._id}
                  blog={blog}
                  index={index}
                  fetchblogs={fetchBlogs} // ✅ Now available here
                />
              ))
            ) : (
              <tr>
                <td colSpan="4" className="text-center text-gray-500 py-6">
                  No blogs found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ListBlog;

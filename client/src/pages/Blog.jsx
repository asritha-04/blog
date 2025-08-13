// Blog.jsx
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { useAppContext } from '../context/AppContext';
import { toast } from 'react-hot-toast';

const Blog = () => {
  const { axios } = useAppContext();
  const { id } = useParams();

  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [name, setName] = useState('');
  const [content, setContent] = useState('');

  // Fetch blog and comments
  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const { data } = await axios.get(`/api/blog/${id}`);
        data.success ? setPost(data.blog) : toast.error(data.message);
      } catch (err) {
        toast.error(err.message);
      }
    };

    const fetchComments = async () => {
      try {
        const { data } = await axios.post(`/api/blog/comments`, { blogId: id });
        data.success ? setComments(data.comments) : toast.error(data.message);
      } catch (err) {
        toast.error(err.message);
      }
    };

    fetchBlog();
    fetchComments();
  }, [id, axios]);

  // Add new comment
  const handleAddComment = async (e) => {
    e.preventDefault();
    if (!name.trim() || !content.trim()) return;

    try {
      const { data } = await axios.post(`/api/blog/add-comment`, {
        blog: id,
        name,
        content,
      });

      if (data.success) {
        toast.success("Comment added");
        setComments((prev) => [
          {
            _id: Date.now(),
            name,
            content,
            createdAt: new Date(),
          },
          ...prev,
        ]);
        setName('');
        setContent('');
      } else {
        toast.error(data.message);
      }
    } catch (err) {
      toast.error(err.message);
    }
  };

  if (!post) {
    return (
      <div className="mx-auto max-w-3xl p-8 text-center text-xl text-gray-600">
        Loading post...
      </div>
    );
  }

  const formattedDate = new Date(post.createdAt).toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <>
      <Navbar />
      <main className="pt-28 pb-24">
        {/* Post */}
        <article className="mx-auto max-w-3xl space-y-8 px-4">
          <div className="relative overflow-hidden rounded-3xl shadow-xl">
            <img
              src={post.image}
              alt={post.title}
              className="h-72 w-full object-cover"
            />
          </div>

          <p className="text-sm text-gray-500">📅 Published on {formattedDate}</p>
          <span className="inline-block rounded-full bg-gradient-to-r from-blue-400 via-violet-500 to-pink-500 px-4 py-1.5 text-xs font-semibold text-white">
            {post.category}
          </span>

          <h1 className="text-4xl font-bold">{post.title}</h1>
          <div
            className="prose max-w-none"
            dangerouslySetInnerHTML={{ __html: post.description }}
          />
        </article>

        {/* Comments Section */}
        <section className="mx-auto mt-16 max-w-2xl space-y-8 px-4">
          <h2 className="text-2xl font-semibold">
            {comments.length} Comment{comments.length !== 1 && 's'}
          </h2>

          {comments.length > 0 ? (
            <div className="max-h-[28rem] overflow-y-auto divide-y divide-gray-200 rounded-xl shadow-sm">
              {comments.map((c) => (
                <div key={c._id} className="flex gap-4 bg-white p-5 odd:bg-gray-50">
                  <div className="h-10 w-10 flex-none rounded-full bg-gradient-to-br from-blue-500 to-pink-500 text-white flex items-center justify-center font-bold text-sm">
                    {c.name[0].toUpperCase()}
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between">
                      <span className="font-medium">{c.name}</span>
                      <span className="text-xs text-gray-500">
                        {new Date(c.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    <p>{c.content}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-600">Be the first to comment.</p>
          )}

          {/* Add Comment */}
          <form
            onSubmit={handleAddComment}
            className="space-y-4 bg-gray-50 p-6 rounded-xl shadow-sm"
          >
            <input
              type="text"
              placeholder="Your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full border border-gray-300 px-4 py-2 rounded-md"
            />
            <textarea
              rows="4"
              placeholder="Add your comment..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="w-full border border-gray-300 px-4 py-2 rounded-md"
            />
            <button
              type="submit"
              className="bg-blue-600 text-white px-5 py-2 rounded-md hover:bg-blue-700"
            >
              Post Comment
            </button>
          </form>
        </section>
      </main>
    </>
  );
};

export default Blog;

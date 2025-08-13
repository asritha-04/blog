import React, { useEffect, useState } from 'react';
import { toast } from 'react-hot-toast';
import CommentTableItem from '../../components/admin/CommentTableItem';
import { useAppContext } from '../../context/AppContext';

const Comments = () => {
  const [comments, setComments] = useState([]);
  const [filter, setFilter] = useState('all'); // 'all', 'approved', 'not_approved'
  const { axios } = useAppContext();

  const fetchComments = async () => {
    try {
      const { data } = await axios.get('/api/admin/comments');
      if (data.success) {
        setComments(data.comments);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    fetchComments();
  }, []);

  const filteredComments = comments.filter((comment) => {
    if (filter === 'approved') return comment.isApproved;
    if (filter === 'not_approved') return !comment.isApproved;
    return true;
  });

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">All Comments</h2>
        <div className="space-x-2">
          {['all', 'approved', 'not_approved'].map((type) => (
            <button
              key={type}
              onClick={() => setFilter(type)}
              className={`px-3 py-1 text-sm rounded ${
                filter === type
                  ? `bg-${type === 'approved' ? 'green' : type === 'not_approved' ? 'yellow' : 'blue'}-600 text-white`
                  : `bg-${type === 'approved' ? 'green' : type === 'not_approved' ? 'yellow' : 'blue'}-100 text-${type === 'approved' ? 'green' : type === 'not_approved' ? 'yellow' : 'blue'}-700`
              }`}
            >
              {type.replace('_', ' ').toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-x-auto rounded-lg shadow">
        <table className="min-w-full bg-white border border-gray-200">
          <thead>
            <tr className="bg-gray-100 text-gray-700 text-left text-sm">
              <th className="px-4 py-3 border-b">Blog Title & Comment</th>
              <th className="px-4 py-3 border-b">Date</th>
              <th className="px-4 py-3 border-b">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredComments.map((comment) => (
              <CommentTableItem
                key={comment._id}
                item={comment}
                fetchComments={fetchComments}
              />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Comments;

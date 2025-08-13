import React from 'react';
import { toast } from 'react-hot-toast';
import { assets } from '../../assets/assets';

import { useAppContext } from '../../context/AppContext';

const CommentTableItem = ({ item, fetchComments }) => {
  const { axios } = useAppContext();

  const approveComment = async () => {
    try {
      const { data } = await axios.post('/api/admin/approve-comment', { id: item._id });
      if (data.success) {
        toast.success(data.message);
        fetchComments(); // ✅ Refresh comment list
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  const disapproveComment = async () => {
    try {
      const { data } = await axios.post('/api/admin/delete-comment', { id: item._id });
      if (data.success) {
        toast.success('Comment disapproved');
        fetchComments(); // ✅ Refresh comment list
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <tr className="text-sm text-gray-800 hover:bg-gray-50">
      <td className="px-4 py-3 border-b">
        <p className="font-medium text-gray-900">{item.blog?.title || 'No Blog Title'}</p>
        <p className="italic text-gray-700">"{item.content}"</p>
        <p className="text-xs text-gray-500 mt-1">By: {item.name}</p>
      </td>
      <td className="px-4 py-3 border-b">
        {new Date(item.createdAt).toLocaleDateString()}
      </td>
      <td className="px-4 py-3 border-b space-x-2">
        <button onClick={approveComment} title="Approve">
          <img src={assets.tick_icon} alt="Approve" className="w-5 h-5 inline-block" />
        </button>
        <button onClick={disapproveComment} title="Disapprove">
          <img src={assets.cross_icon} alt="Disapprove" className="w-5 h-5 inline-block" />
        </button>
      </td>
    </tr>
  );
};

export default CommentTableItem;

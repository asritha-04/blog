import React, { useEffect, useState } from 'react';
import BlogTableItem from '../../components/admin/BlogTableItem';
import { useAppContext } from '../../context/AppContext';
import { toast } from 'react-hot-toast';

const Dashboard = () => {
  const { axios } = useAppContext();

  const [dashboardData, setDashboardData] = useState({
    blogs: 0,
    comments: 0,
    drafts: 0,
    recentBlogs: [],
  });

  const fetchDashboardData = async () => {
    try {
      const { data } = await axios.get('/api/admin/dashboard');
      if (data.success) {
        setDashboardData(data.dashboardData);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  return (
    <div className="p-6 space-y-6">
      {/* Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow p-4 text-center">
          <h2 className="text-lg font-semibold text-gray-700">Blogs</h2>
          <p className="text-3xl font-bold text-indigo-600">{dashboardData.blogs}</p>
        </div>
        <div className="bg-white rounded-lg shadow p-4 text-center">
          <h2 className="text-lg font-semibold text-gray-700">Comments</h2>
          <p className="text-3xl font-bold text-indigo-600">{dashboardData.comments}</p>
        </div>
        <div className="bg-white rounded-lg shadow p-4 text-center">
          <h2 className="text-lg font-semibold text-gray-700">Drafts</h2>
          <p className="text-3xl font-bold text-indigo-600">{dashboardData.drafts}</p>
        </div>
      </div>

      {/* Recent Blogs */}
      <div>
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Recent Blogs</h2>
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
              {dashboardData.recentBlogs.map((item, index) => (
                <BlogTableItem
                  key={index}
                  blog={item}
                  index={index}
                  fetchblogs={fetchDashboardData} // ✅ Fixed prop
                />
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

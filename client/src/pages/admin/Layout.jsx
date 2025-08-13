import React from 'react'
import { assets } from '../../assets/assets'
import { Outlet, useNavigate } from 'react-router-dom'
import Sidebar from '../../components/admin/Sidebar'
import { useAppContext } from '../../context/AppContext'

const Layout = () => {
  
  const {axios,setToken,navigate} =useAppContext();

  const logout = () => {
    localStorage.removeItem('token');
    axios.defaults.headers.common['Authorization']=null;
    setToken(null);
    navigate('/')
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top Navbar */}
      <div className="flex items-center justify-between px-6 py-4 bg-white shadow-md">
        <img
          src={assets.logo}
          alt="Logo"
          className="w-32 sm:w-40 cursor-pointer hover:scale-105 transition-transform duration-200"
          onClick={() => navigate('/')}
        />
        <button
          className="px-4 py-2 text-sm font-semibold text-white bg-red-500 rounded-md shadow
                     hover:bg-red-600 transition duration-200 focus:outline-none focus:ring-2
                     focus:ring-red-400 focus:ring-offset-1"
          onClick={logout}
        >
          Logout
        </button>
      </div>

      {/* Sidebar + Main Content */}
      <div className="flex flex-1 min-h-0">
        {/* Sidebar */}
        <Sidebar />

        {/* Main Content */}
        <main className="flex-1 p-6 overflow-y-auto bg-gray-50">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default Layout

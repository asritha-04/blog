import React from 'react'
import { NavLink } from 'react-router-dom'
import { assets } from '../../assets/assets'

const navItems = [
  { name: 'Dashboard', to: '/admin', icon: assets.home_icon },
  { name: 'Add Blog', to: '/admin/addBlog', icon: assets.edit_icon },
  { name: 'List Blog', to: '/admin/listBlog', icon: assets.list_icon },
  { name: 'Comments', to: '/admin/comments', icon: assets.comment_icon }
]

const Sidebar = () => {
  return (
    <aside className="w-64 bg-white shadow-md border-r min-h-full">
      <nav className="flex flex-col p-4 gap-3">
        {navItems.map((item) => (
            <NavLink
            key={item.name}
            to={item.to}
            end={item.to === '/admin'} // 👈 only add `end` for /admin
            className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-2 rounded-md transition
                ${isActive
                ? 'bg-indigo-100 text-indigo-700 font-semibold'
                : 'text-gray-700 hover:bg-gray-100'}`
            }
            >
            <img src={item.icon} alt="" className="w-5 h-5" />
            <span>{item.name}</span>
            </NavLink>

        ))}
      </nav>
    </aside>
  )
}

export default Sidebar

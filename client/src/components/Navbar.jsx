import React from 'react'
import { assets } from '../assets/assets'
import { useNavigate } from 'react-router-dom'
import { useAppContext } from '../context/AppContext';

const Navbar = () => {

    
    const {navigate,token} =useAppContext();

  return (
    /* Full‑width frosted‑glass navbar */
    <header className="fixed inset-x-0 top-0 z-50 ">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Logo */}
        <img onClick={()=>navigate('/')}
          src={assets.logo}
          alt="App logo"
          className="h-9 w-auto select-none cursor-pointer"
        />

        {/* Login button + arrow */}
        <button onClick={()=>navigate('/admin')}
          className="group inline-flex items-center gap-1 rounded-md bg-gradient-to-r
                     from-indigo-600 via-purple-600 to-pink-600 px-4 py-2
                     text-sm font-semibold text-white shadow transition
                     hover:shadow-lg focus:outline-none focus:ring-2
                     focus:ring-pink-500 cursor-pointer"
        >
          <span className="uppercase tracking-wide">{token? 'dashboard' :'Login'}</span>
          <img
            src={assets.arrow}
            alt=""
            className="h-4 w-4 transition-transform duration-200 ease-out
                       group-hover:translate-x-0.5 group-hover:rotate-12 cursor-pointer"
          />
        </button>
      </nav>
    </header>
  )
}

export default Navbar

import React from 'react';
import { NavLink } from 'react-router-dom';

function Navbar() {
  const linkStyle = "px-6 py-2 rounded-2xl bg-blue-500 text-white hover:bg-blue-600 transition duration-200 font-semibold";

  return (
    <div className='flex flex-row justify-evenly p-4 bg-gray-900'>
      <NavLink 
        to="/" 
        className={({ isActive }) => isActive ? `${linkStyle} scale-105` : linkStyle}
      >
        Home
      </NavLink>

      <NavLink 
        to="/pastes" 
        className={({ isActive }) => isActive ? `${linkStyle} scale-105` : linkStyle}
      >
        Pastes
      </NavLink>
    </div>
  );
}

export default Navbar;

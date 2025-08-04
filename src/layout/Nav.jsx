import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Button from '../component/Button';
import Input from '../component/Input';

function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <nav className='bg-white shadow-md fixed w-full z-10 top-0 left-0'>
        <div className="container w-full flex justify-between items-center  h-[60px] px-6 py-4">
          {/* Logo */}
          <div className="text-[27px] font-semibold text-[#1e5fd7] font-mono">
            <i className="fa-brands fa-react pr-2"></i>REACT USERS
          </div>

          {/* Desktop Menu */}
          <ul className='hidden md:flex text-[20px] text-gray-700 space-x-8 py-[5px]'>
            <li><Link to="/" className='hover:text-blue-500'>Home</Link></li>
            <li><Link to="/about" className='hover:text-blue-500'>About</Link></li>
            <li><Link to="/users" className='hover:text-blue-500'>Users</Link></li>
            <Input />
          </ul>
            
          {/* Mobile Icon */}
          <div className="md:hidden text-2xl text-gray-700 cursor-pointer" onClick={() => setMenuOpen(!menuOpen)}>
            <i className={menuOpen ? "fas fa-times" : "fas fa-bars"}></i>
          </div>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <ul className='md:hidden flex flex-col items-center bg-white px-6 py-4 text-[20px] text-gray-700 space-y-4 shadow-md'>
            <li><Link to="/" className='hover:text-blue-500' onClick={() => setMenuOpen(false)}>Home</Link></li>
            <li><Link to="/about" className='hover:text-blue-500' onClick={() => setMenuOpen(false)}>About</Link></li>
                      <li><Link to="/users" className='hover:text-blue-500' onClick={() => setMenuOpen(false)}>Users</Link></li>
                      <Input/>
          </ul>
        )}
      </nav>
    </>
  );
}

export default Nav;

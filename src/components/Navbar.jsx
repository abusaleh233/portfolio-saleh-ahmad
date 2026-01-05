import React from 'react';
import { Link, NavLink } from 'react-router';

const Navbar = () => {
    const navLinkStyles = ({ isActive }) =>
        `text-sm uppercase tracking-wider transition-colors duration-300 ${isActive ? 'text-blue-600 font-bold' : 'text-gray-600 hover:text-blue-500 font-medium'
        }`;

    const links = (
        <>
            <li><NavLink to="/" className={navLinkStyles}>Home</NavLink></li>
            <li><NavLink to="/about-us" className={navLinkStyles}>About Me</NavLink></li>
            <li><NavLink to="/skills" className={navLinkStyles}>Skills</NavLink></li>
            <li><NavLink to="/projects" className={navLinkStyles}>Projects</NavLink></li>
            <li><NavLink to="/contacts" className={navLinkStyles}>Contacts</NavLink></li>
        </>
    );

    return (
        <div className="navbar bg-base-100 shadow-sm sticky top-0 z-50 px-4 md:px-10 lg:px-16">
            <div className="navbar-start">
                <div className="dropdown">
                    <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden p-0 mr-2">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" />
                        </svg>
                    </div>
                    <ul tabIndex={0} className="menu menu-sm dropdown-content bg-base-100 rounded-box z-[1] mt-3 w-52 p-4 shadow-lg gap-3">
                        {links}
                    </ul>
                </div>
                {/* Logo */}
                <Link to="/" className="text-xl md:text-2xl font-black tracking-tighter text-blue-600">
                    SALEH<span className="text-gray-800"> AHMAD</span>
                </Link>
            </div>

            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal px-1 gap-8">
                    {links}
                </ul>
            </div>

            <div className="navbar-end">
                <Link to="/contacts" className="btn btn-primary btn-sm md:btn-md rounded-full px-6 text-white shadow-md hover:shadow-blue-200 transition-all border-none bg-blue-600">
                    Hire Me
                </Link>
            </div>
        </div>
    );
};

export default Navbar;
import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { UserCircleIcon, UserIcon, ArrowRightOnRectangleIcon } from '@heroicons/react/24/outline';

const Navbar = () => {
    const location = useLocation();
    const [isProfileOpen, setIsProfileOpen] = useState(false);
    const navigate = useNavigate(); // Definește hook-ul în interiorul componentei

    const user = {
        role: localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')).role : 'doctor'
    };

    const isActive = (path) => location.pathname === path;

    const allNavLinks = [
        { name: 'Dashboard', path: '/dashboard', roles: ['admin', 'doctor'] },
        { name: 'Patients', path: '/patients', roles: ['doctor'] },
        { name: 'Users', path: '/users', roles: ['admin'] },
    ];

    const allowedLinks = allNavLinks.filter(link =>
        link.roles.includes(user.role)
    );

    return (
        <nav className="fixed top-0 left-0 w-full z-50 bg-[#121212]/80 backdrop-blur-md border-b border-white/5 px-10 h-16 flex justify-between items-center">
            <div className="text-xl font-bold tracking-tighter text-white shrink-0">
                CLINICAL<span className="text-[#FE5D26]">CURATOR</span>
            </div>

            <div className="absolute left-1/2 -translate-x-1/2 flex gap-8 h-full">
                {allowedLinks.map((link) => (
                    <Link
                        key={link.path}
                        to={link.path}
                        className={`relative flex items-center text-sm font-bold transition-all duration-300 h-full group
                            ${isActive(link.path)
                                ? 'text-white -translate-y-[2px]'
                                : 'text-gray-400 hover:text-white hover:-translate-y-[2px]'}`}
                    >
                        {link.name}
                        <div className={`absolute bottom-0 left-0 w-full h-[2px] bg-[#FE5D26] transition-transform duration-300 origin-center
                            ${isActive(link.path) ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`}
                        />
                    </Link>
                ))}
            </div>

            <div className="flex items-center gap-6 shrink-0">
                <div className="relative">
                    <button
                        onClick={() => setIsProfileOpen(!isProfileOpen)}
                        className="flex items-center justify-center text-gray-400 hover:text-white transition-colors"
                    >
                        <UserCircleIcon className="w-8 h-8" />
                    </button>

                    {isProfileOpen && (
                        <>
                            <div className="fixed inset-0 z-0" onClick={() => setIsProfileOpen(false)}></div>

                            <div className="absolute right-0 mt-3 w-48 bg-[#1A1A1A] border border-white/10 rounded-xl shadow-2xl py-2 z-10 overflow-hidden animate-in fade-in zoom-in duration-200">
                                <Link
                                    to={`/users/edit/${JSON.parse(localStorage.getItem('user')).id}`}
                                    className="flex items-center gap-3 px-4 py-3 text-xs font-bold text-gray-400 hover:bg-[#FE5D26] hover:text-white transition-colors border-b border-white/5"
                                    onClick={() => setIsProfileOpen(false)}
                                >
                                    <UserIcon className="w-4 h-4" />
                                    PROFILE
                                </Link>
                                <button
                                    onClick={() => {
                                        localStorage.removeItem('token');
                                        localStorage.removeItem('user');
                                        setIsProfileOpen(false);
                                        navigate('/');
                                    }}
                                    className="w-full flex items-center gap-3 px-4 py-3 text-xs font-bold text-red-500 hover:bg-red-500 hover:text-white transition-colors cursor-pointer"
                                >
                                    <ArrowRightOnRectangleIcon className="w-4 h-4" />
                                    LOGOUT
                                </button>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;

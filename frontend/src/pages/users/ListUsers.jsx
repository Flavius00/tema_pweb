import React, { useState, useEffect } from 'react';
import { PlusIcon, ChevronLeftIcon, ChevronRightIcon, EllipsisHorizontalIcon } from '@heroicons/react/24/solid';
import { Link } from 'react-router-dom';
import { apiFetch } from '../../utils/api'; // Importăm utilitarul API configurat anterior

const ListUsers = () => {
    // 1. Inițializăm state-ul pentru utilizatorii din baza de date
    const [users, setUsers] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    // 2. Fetch pentru preluarea staff-ului medical (Ruta GET /api/v1/users)
    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const data = await apiFetch('/users');
                setUsers(data);
            } catch (error) {
                console.error('Eroare la preluarea utilizatorilor:', error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchUsers();
    }, []);

    if (isLoading) return <div className="text-white text-center p-10 font-bold tracking-widest uppercase text-xs">Loading staff...</div>;

    return (
        <div className="min-h-screen bg-[#121212] text-white font-sans px-12 py-10">
            <div className="max-w-[1600px] mx-auto flex justify-between items-start mb-10">
                <div>
                    <h1 className="text-3xl font-semibold mb-1">User Management</h1>
                    <p className="text-gray-500 text-sm font-medium">Manage clinical staff access and permissions.</p>
                </div>
                <Link
                    to="/users/create"
                    className="bg-[#FE5D26] hover:bg-[#e45222] text-white px-6 py-3 rounded-lg font-bold flex items-center gap-2 transition-all shadow-lg shadow-[#FE5D26]/10"
                >
                    <PlusIcon className="w-5 h-5" /> Add User
                </Link>
            </div>

            <div className="max-w-[1600px] mx-auto border border-white/5 rounded-xl bg-[#161616]/30 overflow-hidden shadow-sm mb-10">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="text-[10px] uppercase tracking-[0.2em] text-gray-600 border-b border-white/5 font-bold">
                            <th className="px-8 py-5">Name</th>
                            <th className="px-8 py-5">Role</th>
                            <th className="px-8 py-5">Department</th>
                            <th className="px-8 py-5">Status</th>
                            <th className="px-8 py-5"></th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map((user, idx) => {
                            // Mapăm statusul de verificare din DB (boolean/tinyint) la string-urile din UI
                            const isVerified = user.email_verified_at !== null && user.email_verified_at !== undefined;
                            const userStatus = isVerified ? 'Verified' : 'Pending';
                            const displayRole = user.role === 'admin' ? 'System Admin' : 'Doctor';

                            return (
                                <tr key={user.id || idx} className="border-b border-white/5 hover:bg-white/[0.01] transition-all group">
                                    <td className="px-8 py-5">
                                        <div className="flex items-center gap-4 font-medium">
                                            {/* Înlocuim clasa hardcodată user.color cu proprietatea hex din inline style */}
                                            <div 
                                                className="w-10 h-10 rounded flex items-center justify-center border border-white/5 group-hover:border-[#FE5D26]/30 transition-colors"
                                                style={{ backgroundColor: user.color || '#262626' }}
                                            >
                                            </div>
                                            <div>
                                                {/* Combinăm prenumele și numele din Laravel */}
                                                <p className="text-sm font-bold text-gray-200">{`${user.first_name} ${user.last_name}`}</p>
                                                <p className="text-[11px] text-gray-600 mt-0.5">{user.email}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-8 py-5 text-sm text-gray-300 font-medium">{displayRole}</td>
                                    <td className="px-8 py-5 text-sm text-gray-300 font-medium">{user.department || 'N/A'}</td>
                                    <td className="px-8 py-5">
                                        <div className="flex items-center gap-2">
                                            <div className={`w-1.5 h-1.5 rounded-full ${userStatus === 'Verified' ? 'bg-[#4FA5E8]' : 'bg-[#FE5D26] animate-pulse'}`} />
                                            <span className={`text-xs font-bold uppercase tracking-tighter ${userStatus === 'Verified' ? 'text-[#4FA5E8]' : 'text-[#FE5D26]'}`}>
                                                {userStatus}
                                            </span>
                                        </div>
                                    </td>
                                    <td className="px-8 py-5 text-right">
                                        <EllipsisHorizontalIcon className="w-6 h-6 text-gray-700 cursor-pointer hover:text-white transition-colors inline-block" />
                                    </td>
                                </tr>
                            );
                        })}

                        {users.length === 0 && (
                            <tr>
                                <td colSpan="5" className="px-8 py-10 text-center text-gray-600 text-sm font-bold">
                                    No medical staff registered yet.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>

                <div className="px-8 py-5 flex justify-between items-center bg-[#141414]/50">
                    {/* Actualizăm numărul total în mod dinamic */}
                    <p className="text-[11px] text-gray-600 font-bold tracking-tight">{users.length} of {users.length} users</p>
                    <div className="flex items-center gap-3 text-[11px] font-bold">
                        <ChevronLeftIcon className="w-4 h-4 text-gray-700 cursor-not-allowed" />
                        <span className="bg-[#FE5D26] text-white px-2.5 py-1 rounded cursor-pointer shadow-lg shadow-[#FE5D26]/20">1</span>
                        <ChevronRightIcon className="w-4 h-4 text-gray-500 hover:text-white cursor-pointer transition-colors" />
                    </div>
                </div>
            </div>

            <div className="max-w-[1600px] mx-auto grid grid-cols-2 gap-6">
                <div className="bg-[#161616]/50 border border-white/5 rounded-xl p-8 flex flex-col justify-between hover:border-white/10 transition-all">
                    <p className="text-[10px] font-bold text-gray-600 uppercase tracking-widest mb-6">Permission Level</p>
                    <div>
                        <h3 className="text-4xl font-bold text-white tracking-tight">System Admin</h3>
                        <p className="text-gray-500 text-sm mt-1 font-medium">Standard medical protocol</p>
                    </div>
                </div>

                <div className="bg-[#161616]/50 border border-white/5 rounded-xl p-8 hover:border-white/10 transition-all">
                    <p className="text-[10px] font-bold text-gray-600 uppercase tracking-widest mb-6">License Utilization</p>
                    <h3 className="text-5xl font-bold text-white tracking-tight mb-6">89%</h3>
                    <div className="w-full bg-[#1A1A1A] h-2 rounded-full overflow-hidden">
                        <div
                            className="bg-[#FE5D26] h-full rounded-full shadow-[0_0_15px_rgba(254,93,38,0.3)] transition-all duration-1000"
                            style={{ width: '89%' }}
                        ></div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ListUsers;
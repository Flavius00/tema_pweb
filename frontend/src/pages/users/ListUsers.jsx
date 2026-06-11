import React, { useState, useEffect } from 'react';
import { PlusIcon, ChevronLeftIcon, ChevronRightIcon, EllipsisHorizontalIcon } from '@heroicons/react/24/solid';
import { Link } from 'react-router-dom';
import { apiFetch } from '../../utils/api';

const ListUsers = () => {
    const [users, setUsers] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    // State pentru a urmări ce dropdown este deschis (va conține user.id sau null)
    const [activeDropdown, setActiveDropdown] = useState(null);

    // Fetch pentru preluarea staff-ului medical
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

    // Închide dropdown-ul dacă se dă click oriunde în afara lui
    useEffect(() => {
        const handleOutsideClick = () => setActiveDropdown(null);
        window.addEventListener('click', handleOutsideClick);
        return () => window.removeEventListener('click', handleOutsideClick);
    }, []);

    // Funcție pentru ștergerea unui utilizator
    const handleDeleteUser = async (userId) => {
        if (window.confirm('Are you sure you want to permanently delete this staff member?')) {
            try {
                await apiFetch(`/user/${userId}`, {
                    method: 'DELETE',
                });

                // Actualizăm starea locală pentru a elimina utilizatorul din tabel fără refresh
                setUsers(prev => prev.filter(user => user.id !== userId));
                alert('Staff account deleted successfully.');
            } catch (error) {
                console.error('Eroare la ștergerea utilizatorului:', error);
                alert('Eroare: ' + error.message);
            }
        }
    };

    const totalUsers = users.length;
    const verifiedUsers = users.filter(user => user.email_verified_at !== null && user.email_verified_at !== undefined).length;
    // Prevenim împărțirea la 0 în cazul în care array-ul de useri este gol
    const utilizationPercentage = totalUsers > 0 ? Math.round((verifiedUsers / totalUsers) * 100) : 0;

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

            {/* Am scos overflow-hidden de pe containerul tabelului pentru ca dropdown-ul să poată ieși din cadru */}
            <div className="max-w-[1600px] mx-auto border border-white/5 rounded-xl bg-[#161616]/30 shadow-sm mb-10 relative">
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
                            const isVerified = user.email_verified_at !== null && user.email_verified_at !== undefined;
                            const userStatus = isVerified ? 'Verified' : 'Pending';
                            const displayRole = user.role === 'admin' ? 'System Admin' : 'Doctor';

                            return (
                                <tr key={user.id || idx} className="border-b border-white/5 hover:bg-white/[0.01] transition-all group">
                                    <td className="px-8 py-5">
                                        <div className="flex items-center gap-4 font-medium">
                                            <div
                                                className="w-10 h-10 rounded flex items-center justify-center border border-white/5 group-hover:border-[#FE5D26]/30 transition-colors"
                                                style={{ backgroundColor: user.color || '#262626' }}
                                            ></div>
                                            <div>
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

                                    {/* Zona de acțiuni cu Dropdown */}
                                    <td className="px-8 py-5 text-right relative">
                                        <button
                                            type="button"
                                            onClick={(e) => {
                                                e.stopPropagation(); // Oprim propagarea ca să nu se închidă instant prin window click
                                                setActiveDropdown(activeDropdown === user.id ? null : user.id);
                                            }}
                                            className="focus:outline-none p-1 block ml-auto"
                                        >
                                            <EllipsisHorizontalIcon className="w-6 h-6 text-gray-700 cursor-pointer hover:text-white transition-colors inline-block" />
                                        </button>

                                        {/* Dropdown Meniu */}
                                        {activeDropdown === user.id && (
                                            <div className="absolute right-8 mt-2 w-36 bg-[#1e1e1e] border border-white/10 rounded-xl shadow-2xl z-50 overflow-hidden text-left animate-in fade-in zoom-in-95 duration-100">
                                                <Link
                                                    to={`/users/edit/${user.id}`}
                                                    className="block w-full px-4 py-2.5 text-xs font-bold text-gray-300 hover:text-white hover:bg-[#262626] transition-colors"
                                                >
                                                    Update Info
                                                </Link>
                                                <button
                                                    type="button"
                                                    onClick={() => handleDeleteUser(user.id)}
                                                    className="w-full block text-left px-4 py-2.5 text-xs font-bold text-red-500 hover:text-red-400 hover:bg-red-500/10 transition-colors border-t border-white/5"
                                                >
                                                    Delete User
                                                </button>
                                            </div>
                                        )}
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

                <div className="px-8 py-5 flex justify-between items-center bg-[#141414]/50 rounded-b-xl">
                    <p className="text-[11px] text-gray-600 font-bold tracking-tight">{users.length} of {users.length} users</p>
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
                    <div className="flex justify-between items-center mb-6">
                        <p className="text-[10px] font-bold text-gray-600 uppercase tracking-widest">License Utilization</p>
                        <span className="text-[10px] text-gray-500 font-medium">
                            {verifiedUsers} / {totalUsers} verified
                        </span>
                    </div>
                    <h3 className="text-5xl font-bold text-white tracking-tight mb-6">
                        {utilizationPercentage}%
                    </h3>
                    <div className="w-full bg-[#1A1A1A] h-2 rounded-full overflow-hidden">
                        <div
                            className="bg-[#FE5D26] h-full rounded-full shadow-[0_0_15px_rgba(254,93,38,0.3)] transition-all duration-300"
                            style={{ width: `${utilizationPercentage}%` }}
                        ></div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ListUsers;

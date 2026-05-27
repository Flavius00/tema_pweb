import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { apiFetch } from '../../utils/api';

const Dashboard = () => {
    const navigate = useNavigate();
    const [patients, setPatients] = useState([]);
    const [currentUser, setCurrentUser] = useState(null);

    const now = new Date();
    const formattedDate = now.toLocaleDateString('en-US', {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
    });

    useEffect(() => {
        // Preluăm datele utilizatorului (doctorului/adminului) logat din localStorage
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            setCurrentUser(JSON.parse(storedUser));
        }

        // Preluăm pacienții pentru a genera statisticile
        const fetchPatients = async () => {
            try {
                const data = await apiFetch('/patients');
                setPatients(data);
            } catch (err) {
                console.error('Eroare la preluarea pacienților:', err);
            }
        };

        fetchPatients();
    }, []);

    // Verificăm dacă utilizatorul conectat are rolul de admin
    const isAdmin = currentUser?.role === 'admin';

    // Calcule pentru statistici
    const activePatientsCount = patients.length;
    
    const pendingScansCount = patients.filter(
        (p) => p.status === 'Processing' || p.status === 'Pending Upload'
    ).length;
    
    const completedScansCount = patients.filter(
        (p) => p.status === 'Completed'
    ).length;

    // Extragem ultimele 3 înregistrări pentru secțiunea "Live Updates"
    const recentPatients = [...patients]
        .sort((a, b) => b.id - a.id)
        .slice(0, 3);

    return (
        <div className="min-h-screen bg-[#121212] text-white font-sans p-8">
            <header className="max-w-[1400px] mx-auto mb-12">
                <h1 className="text-4xl font-medium mb-2 tracking-tight">
                    Welcome, {isAdmin ? '' : 'Dr. '} {currentUser?.last_name || 'System'}
                </h1>
                <p className="text-gray-500 text-sm font-normal tracking-wide">
                    {formattedDate} <span className="mx-2 text-gray-800">•</span> Clinical Summary Overview
                </p>
            </header>

            <main className="max-w-[1400px] mx-auto">
                <div className="grid grid-cols-12 gap-6 mb-12">

                    <div className="col-span-8 bg-[#161616] rounded-2xl border border-white/5 p-10 flex flex-col justify-between min-h-[380px]">
                        <div>
                            <p className="text-[11px] font-semibold text-gray-500 uppercase tracking-[0.2em] mb-6">Active Patients</p>
                            <h2 className="text-[140px] font-bold leading-none tracking-tighter">
                                {activePatientsCount}
                            </h2>
                        </div>
                        <div className="flex items-center text-[#4FA5E8] text-sm font-medium">
                            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                            </svg>
                            Live clinical database
                        </div>
                    </div>

                    <div className="col-span-4 flex flex-col gap-6">
                        <div className="bg-[#161616] rounded-2xl border-l-4 border-l-[#FE5D26] border-y border-r border-white/5 p-8 flex-1 flex flex-col justify-center">
                            <p className="text-[11px] font-semibold text-gray-500 uppercase tracking-[0.2em] mb-4">Pending Scans</p>
                            <h3 className="text-6xl font-bold mb-2 text-white">
                                {String(pendingScansCount).padStart(2, '0')}
                            </h3>
                            <p className="text-[#FE5D26] text-[11px] font-semibold uppercase tracking-widest">Awaiting AI Processing</p>
                        </div>
                        <div className="bg-[#161616] rounded-2xl border border-white/5 p-8 flex-1 flex flex-col justify-center">
                            <p className="text-[11px] font-semibold text-gray-500 uppercase tracking-[0.2em] mb-4">Completed</p>
                            <h3 className="text-6xl font-bold mb-2">
                                {String(completedScansCount).padStart(2, '0')}
                            </h3>
                            <p className="text-gray-500 text-[11px] font-semibold uppercase tracking-widest">Segmentations done</p>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-12 gap-10">
                    <div className="col-span-4">
                        <h4 className="text-[11px] font-semibold text-gray-500 uppercase tracking-[0.3em] mb-8">Management</h4>
                        <div className="space-y-4">
                            {/* Butoanele actualizate dinamic pe baza rolului */}
                            <button 
                                onClick={() => navigate(isAdmin ? '/users/create' : '/patients/create')}
                                className="w-full bg-[#FE5D26] hover:bg-[#e45222] text-white py-5 px-8 rounded-xl flex justify-between items-center transition-all font-semibold"
                            >
                                <span className="text-base tracking-tight text-white">
                                    {isAdmin ? 'Create New User' : 'Create New Patient'}
                                </span>
                                <span className="text-2xl font-light">+</span>
                            </button>
                            <button 
                                onClick={() => navigate(isAdmin ? '/users' : '/patients')}
                                className="w-full bg-[#1e1e1e] hover:bg-[#252525] text-white py-5 px-8 rounded-xl flex justify-between items-center border border-white/5 transition-all font-semibold"
                            >
                                <span className="text-base tracking-tight text-gray-400">
                                    {isAdmin ? 'View All Users' : 'View All Patients'}
                                </span>
                                <span className="text-xl">→</span>
                            </button>
                        </div>
                    </div>

                    <div className="col-span-8">
                        <div className="flex justify-between items-center mb-8 px-2">
                            <h4 className="text-[11px] font-semibold text-gray-500 uppercase tracking-[0.3em]">Priority Monitoring</h4>
                            <span className="text-[10px] text-[#FE5D26] font-bold uppercase tracking-tighter">Live Updates</span>
                        </div>

                        <div className="space-y-2">
                            {recentPatients.map((patient, i) => {
                                const isCompleted = patient.status === 'Completed';
                                const statusColor = isCompleted ? 'text-[#4FA5E8]' : 'text-[#FE5D26]';
                                const isActive = i === 0;

                                return (
                                    <div
                                        key={patient.id}
                                        onClick={() => navigate(`/patient-details/${patient.id}`)}
                                        className={`flex items-center justify-between p-6 rounded-xl border transition-all cursor-pointer ${
                                            isActive
                                                ? 'bg-[#1c1c1c] border-l-4 border-l-[#FE5D26] border-y border-r border-white/10'
                                                : 'bg-[#161616] border-white/5 hover:bg-[#1a1a1a]'
                                        }`}
                                    >
                                        <div>
                                            <p className="font-semibold text-lg mb-0.5 tracking-tight">{patient.name}</p>
                                            <p className="text-[10px] font-medium text-gray-600 tracking-[0.1em] uppercase">{patient.patient_id}</p>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-[9px] font-semibold text-gray-700 uppercase tracking-[0.2em] mb-1">Status</p>
                                            <div className="flex items-center gap-2 justify-end font-semibold text-xs uppercase tracking-wider">
                                                {isCompleted && <div className="w-1.5 h-1.5 rounded-full bg-[#4FA5E8]"></div>}
                                                {!isCompleted && <div className="w-1.5 h-1.5 rounded-full bg-[#FE5D26] animate-pulse"></div>}
                                                <p className={statusColor}>{patient.status}</p>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                            
                            {recentPatients.length === 0 && (
                                <div className="p-6 text-center text-gray-600 text-sm font-bold uppercase tracking-widest border border-dashed border-white/5 rounded-xl">
                                    No recent activity found.
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Dashboard;
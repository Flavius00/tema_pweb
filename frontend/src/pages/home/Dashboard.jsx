import React from 'react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
    const now = new Date();
    const formattedDate = now.toLocaleDateString('en-US', {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
    });

    return (
        <div className="min-h-screen bg-[#121212] text-white font-sans p-8">
            <header className="max-w-[1400px] mx-auto mb-12">
                <h1 className="text-4xl font-medium mb-2 tracking-tight">Welcome, Dr. Aris</h1>
                <p className="text-gray-500 text-sm font-normal tracking-wide">
                    {formattedDate} <span className="mx-2 text-gray-800">•</span> Clinical Summary Overview
                </p>
            </header>

            <main className="max-w-[1400px] mx-auto">
                <div className="grid grid-cols-12 gap-6 mb-12">

                    <div className="col-span-8 bg-[#161616] rounded-2xl border border-white/5 p-10 flex flex-col justify-between min-h-[380px]">
                        <div>
                            <p className="text-[11px] font-semibold text-gray-500 uppercase tracking-[0.2em] mb-6">Active Patients</p>
                            <h2 className="text-[140px] font-bold leading-none tracking-tighter">142</h2>
                        </div>
                        <div className="flex items-center text-[#4FA5E8] text-sm font-medium">
                            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                            </svg>
                            +12% from last week
                        </div>
                    </div>

                    <div className="col-span-4 flex flex-col gap-6">
                        <div className="bg-[#161616] rounded-2xl border-l-4 border-l-[#FE5D26] border-y border-r border-white/5 p-8 flex-1 flex flex-col justify-center">
                            <p className="text-[11px] font-semibold text-gray-500 uppercase tracking-[0.2em] mb-4">Pending Scans</p>
                            <h3 className="text-6xl font-bold mb-2 text-white">08</h3>
                            <p className="text-[#FE5D26] text-[11px] font-semibold uppercase tracking-widest">3 require urgent review</p>
                        </div>
                        <div className="bg-[#161616] rounded-2xl border border-white/5 p-8 flex-1 flex flex-col justify-center">
                            <p className="text-[11px] font-semibold text-gray-500 uppercase tracking-[0.2em] mb-4">Completed Today</p>
                            <h3 className="text-6xl font-bold mb-2">24</h3>
                            <p className="text-gray-500 text-[11px] font-semibold uppercase tracking-widest">100% of daily goal</p>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-12 gap-10">
                    <div className="col-span-4">
                        <h4 className="text-[11px] font-semibold text-gray-500 uppercase tracking-[0.3em] mb-8">Management</h4>
                        <div className="space-y-4">
                            <button className="w-full bg-[#FE5D26] hover:bg-[#e45222] text-white py-5 px-8 rounded-xl flex justify-between items-center transition-all font-semibold">
                                <span className="text-base tracking-tight text-white">Create New Patient</span>
                                <span className="text-2xl font-light">+</span>
                            </button>
                            <button className="w-full bg-[#1e1e1e] hover:bg-[#252525] text-white py-5 px-8 rounded-xl flex justify-between items-center border border-white/5 transition-all font-semibold">
                                <span className="text-base tracking-tight text-gray-400">View All Patients</span>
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
                            {[
                                { name: "Elena Richardson", id: "PX-9921", status: "In progress", color: "text-[#FE5D26]", active: false },
                                { name: "Samuel Vance", id: "PX-8832", status: "Completed", color: "text-[#4FA5E8]", active: true },
                                { name: "Maya Thompson", id: "PX-4122", status: "Completed", color: "text-[#4FA5E8]", active: false }
                            ].map((item, i) => (
                                <div
                                    key={i}
                                    className={`flex items-center justify-between p-6 rounded-xl border transition-all cursor-pointer ${item.active
                                            ? 'bg-[#1c1c1c] border-l-4 border-l-[#FE5D26] border-y border-r border-white/10'
                                            : 'bg-[#161616] border-white/5 hover:bg-[#1a1a1a]'
                                        }`}
                                >
                                    <div>
                                        <p className="font-semibold text-lg mb-0.5 tracking-tight">{item.name}</p>
                                        <p className="text-[10px] font-medium text-gray-600 tracking-[0.1em] uppercase">{item.id}</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-[9px] font-semibold text-gray-700 uppercase tracking-[0.2em] mb-1">Status</p>
                                        <div className="flex items-center gap-2 justify-end font-semibold text-xs uppercase tracking-wider">
                                            {item.status === "Completed" && <div className="w-1.5 h-1.5 rounded-full bg-[#4FA5E8]"></div>}
                                            <p className={item.color}>{item.status}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Dashboard;
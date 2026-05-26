import React, { useState, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Patients = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [filterStatus, setFilterStatus] = useState('All');
    const [sortConfig, setSortConfig] = useState({ key: 'lastVisit', direction: 'desc' });
    const [isFilterOpen, setIsFilterOpen] = useState(false);
    const [isSortOpen, setIsSortOpen] = useState(false);
    const navigate = useNavigate();

    const initialPatients = [
        { id: '#CL-8829-X', name: "Elena Vance", details: "Female, 34 yrs", status: "Completed", lastVisit: "2023-10-24", initials: "EV" },
        { id: '#CL-4410-B', name: "Julian Thorne", details: "Male, 52 yrs", status: "Processing", lastVisit: "2023-11-02", initials: "JT" },
        { id: '#CL-9102-M', name: "Marcus Aurelius", details: "Male, 28 yrs", status: "Pending Upload", lastVisit: "2023-11-05", initials: "MA" },
        { id: '#CL-1105-S', name: "Sarah Jenkins", details: "Female, 41 yrs", status: "Completed", lastVisit: "2023-11-07", initials: "SJ" },
        { id: '#CL-2290-D', name: "David Chen", details: "Male, 39 yrs", status: "Processing", lastVisit: "2023-11-08", initials: "DC" },
    ];

    const handleRowClick = (patientId) => {
        navigate('/patient-details');
    };

    const processedPatients = useMemo(() => {
        let result = initialPatients.filter(p =>
            p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            p.id.toLowerCase().includes(searchTerm.toLowerCase())
        );

        if (filterStatus !== 'All') {
            result = result.filter(p => p.status === filterStatus);
        }

        result.sort((a, b) => {
            if (a[sortConfig.key] < b[sortConfig.key]) return sortConfig.direction === 'asc' ? -1 : 1;
            if (a[sortConfig.key] > b[sortConfig.key]) return sortConfig.direction === 'asc' ? 1 : -1;
            return 0;
        });

        return result;
    }, [searchTerm, filterStatus, sortConfig]);

    return (
        <div className="min-h-screen bg-[#121212] text-white font-sans px-12 py-10">
            <div className="max-w-[1600px] mx-auto flex justify-between items-start mb-10">
                <div>
                    <h1 className="text-3xl font-semibold mb-1">Patient Directory</h1>
                    <p className="text-gray-500 text-sm font-medium">Managing 1,284 active clinical records</p>
                </div>
                <Link to="/patients/create" className="bg-[#FE5D26] hover:bg-[#e45222] text-white px-6 py-3 rounded-lg font-bold flex items-center gap-2 transition-all">
                    <span className="text-xl">+</span> Add Patient
                </Link>
            </div>

            <div className="max-w-[1600px] mx-auto flex gap-3 mb-8 relative">
                <div className="relative flex-1 max-w-sm">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                    </span>
                    <input
                        type="text"
                        placeholder="Search patients..."
                        className="w-full bg-[#1A1A1A] border border-white/5 rounded-md py-2.5 pl-11 pr-4 text-sm outline-none focus:border-[#FE5D26]/50 transition-all text-gray-200"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>

                <div className="relative">
                    <button
                        onClick={() => { setIsFilterOpen(!isFilterOpen); setIsSortOpen(false) }}
                        className={`bg-[#1A1A1A] border px-5 py-2.5 rounded-md text-sm font-medium flex items-center gap-2 transition-all ${isFilterOpen ? 'border-[#FE5D26] text-[#FE5D26]' : 'border-white/5 text-gray-400 hover:bg-[#222]'}`}
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M3 4h18M6 10h12M9 16h6" strokeWidth="2" strokeLinecap="round" /></svg>
                        {filterStatus === 'All' ? 'Filters' : filterStatus}
                    </button>
                    {isFilterOpen && (
                        <div className="absolute top-12 left-0 w-48 bg-[#1A1A1A] border border-white/10 rounded-lg shadow-2xl z-50 overflow-hidden">
                            {['All', 'Completed', 'Processing', 'Pending Upload'].map(status => (
                                <button
                                    key={status}
                                    onClick={() => { setFilterStatus(status); setIsFilterOpen(false) }}
                                    className="w-full px-4 py-3 text-left text-xs font-bold hover:bg-[#FE5D26] hover:text-white transition-colors border-b border-white/5 last:border-0"
                                >
                                    {status}
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                <div className="relative">
                    <button
                        onClick={() => { setIsSortOpen(!isSortOpen); setIsFilterOpen(false) }}
                        className={`bg-[#1A1A1A] border px-5 py-2.5 rounded-md text-sm font-medium flex items-center gap-2 transition-all ${isSortOpen ? 'border-[#FE5D26] text-[#FE5D26]' : 'border-white/5 text-gray-400 hover:bg-[#222]'}`}
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" strokeWidth="2" strokeLinecap="round" /></svg>
                        Sort by: {sortConfig.key === 'name' ? 'Name' : 'Date'}
                    </button>
                    {isSortOpen && (
                        <div className="absolute top-12 left-0 w-48 bg-[#1A1A1A] border border-white/10 rounded-lg shadow-2xl z-50 overflow-hidden">
                            <button onClick={() => { setSortConfig({ key: 'name', direction: 'asc' }); setIsSortOpen(false) }} className="w-full px-4 py-3 text-left text-xs font-bold hover:bg-[#FE5D26] border-b border-white/5">Name (A-Z)</button>
                            <button onClick={() => { setSortConfig({ key: 'lastVisit', direction: 'desc' }); setIsSortOpen(false) }} className="w-full px-4 py-3 text-left text-xs font-bold hover:bg-[#FE5D26] border-b border-white/5">Newest First</button>
                            <button onClick={() => { setSortConfig({ key: 'lastVisit', direction: 'asc' }); setIsSortOpen(false) }} className="w-full px-4 py-3 text-left text-xs font-bold hover:bg-[#FE5D26]">Oldest First</button>
                        </div>
                    )}
                </div>
            </div>

            <div className="max-w-[1600px] mx-auto border border-white/5 rounded-xl bg-[#161616]/30 overflow-hidden shadow-sm">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="text-[10px] uppercase tracking-[0.2em] text-gray-600 border-b border-white/5 font-bold">
                            <th className="px-8 py-5">Name</th>
                            <th className="px-8 py-5">Medical ID</th>
                            <th className="px-8 py-5">CT Processing Status</th>
                            <th className="px-8 py-5">Last Visit</th>
                            <th className="px-8 py-5"></th>
                        </tr>
                    </thead>
                    <tbody>
                        {processedPatients.map((p, i) => (
                            <tr key={i} className="border-b border-white/5 hover:bg-white/[0.01] transition-all group">
                                <td className="px-8 py-5">
                                    <div className="flex items-center gap-4 font-medium">
                                        <div className="w-10 h-10 bg-[#1E1E1E] rounded flex items-center justify-center text-[11px] font-bold text-gray-500 border border-white/5 group-hover:border-[#FE5D26]/30 transition-colors">
                                            {p.initials}
                                        </div>
                                        <div>
                                            <p className="text-sm font-bold text-gray-200">{p.name}</p>
                                            <p className="text-[11px] text-gray-600 mt-0.5">{p.details}</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-8 py-5 text-sm font-bold text-[#4FA5E8] tracking-tight">{p.id}</td>
                                <td className="px-8 py-5">
                                    <div className="flex items-center gap-2">
                                        <div className={`w-1.5 h-1.5 rounded-full ${p.status === 'Completed' ? 'bg-[#4FA5E8]' : p.status === 'Processing' ? 'bg-[#FE5D26] animate-pulse' : 'bg-gray-600'}`} />
                                        <span className="text-xs font-bold text-gray-500 uppercase tracking-tighter">{p.status}</span>
                                    </div>
                                </td>
                                <td className="px-8 py-5 text-sm text-gray-500 font-medium">
                                    {new Date(p.lastVisit).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                                </td>
                                <td className="px-8 py-5 text-right">
                                <button
                                    onClick={() => handleRowClick(p.id)}
                                    className="text-gray-700 text-xl cursor-pointer hover:text-white transition-colors p-2 hover:bg-white/5 rounded-lg"
                                >
                                    •••
                                </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                <div className="px-8 py-5 flex justify-between items-center bg-[#141414]/50">
                    <p className="text-[11px] text-gray-600 font-bold tracking-tight">Showing {processedPatients.length} of 1,284 patients</p>
                    <div className="flex items-center gap-3 text-[11px] font-bold">
                        <span className="text-gray-700 cursor-not-allowed">{'<'}</span>
                        <span className="bg-[#FE5D26] text-white px-2.5 py-1 rounded cursor-pointer shadow-lg shadow-[#FE5D26]/20">1</span>
                        <span className="text-gray-500 hover:text-white cursor-pointer transition-colors">2</span>
                        <span className="text-gray-500 hover:text-white cursor-pointer transition-colors">3</span>
                        <span className="text-gray-500 hover:text-white cursor-pointer transition-colors">{'>'}</span>
                    </div>
                </div>
            </div>

            <div className="max-w-[1600px] mx-auto grid grid-cols-3 gap-6 mt-10">
                <div className="bg-[#161616]/50 border border-white/5 rounded-xl p-8 flex justify-between items-end relative overflow-hidden group hover:border-white/10 transition-all">
                    <div>
                        <p className="text-[10px] font-bold text-gray-600 uppercase tracking-widest mb-6">Pending CT Scans</p>
                        <h3 className="text-5xl font-bold">42</h3>
                    </div>
                    <div className="p-3 bg-[#4FA5E8]/10 rounded-lg text-[#4FA5E8]">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7" /></svg>
                    </div>
                </div>

                <div className="bg-[#161616]/50 border border-white/5 rounded-xl p-8 flex justify-between items-end relative group hover:border-white/10 transition-all">
                    <div>
                        <p className="text-[10px] font-bold text-gray-600 uppercase tracking-widest mb-6">Average Processing Delay</p>
                        <h3 className="text-5xl font-bold">12m</h3>
                    </div>
                    <div className="p-3 bg-[#FE5D26]/10 rounded-lg text-[#FE5D26]">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    </div>
                </div>

                <div className="bg-[#161616]/50 border border-white/5 rounded-xl p-8 flex justify-between items-end relative group hover:border-white/10 transition-all">
                    <div>
                        <p className="text-[10px] font-bold text-gray-600 uppercase tracking-widest mb-6">Model Confidence Avg.</p>
                        <h3 className="text-5xl font-bold">99.2%</h3>
                    </div>
                    <div className="p-3 bg-[#4FA5E8]/10 rounded-lg text-[#4FA5E8]">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Patients;
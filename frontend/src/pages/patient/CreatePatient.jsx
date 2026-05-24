import React, { useState } from 'react';
import { UserPlusIcon, CalendarIcon, IdentificationIcon, UserGroupIcon, ClockIcon, CheckCircleIcon } from '@heroicons/react/24/outline';

const CreatePatient = () => {
    const [formData, setFormData] = useState({
        name: '',
        age: '',
        patient_id: '',
        last_scan: '',
        doctor_id: '',
        status: 'Pending Upload'
    });

    const doctors = [
        { id: 1, name: 'Dr. Elena Sterling' },
        { id: 2, name: 'Dr. Marcus Chen' },
        { id: 3, name: 'Dr. Sarah Halloway' },
    ];

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Date trimise către baza de date:', formData);
        alert('Pacient creat cu succes!');
    };

    return (
        <div className="min-h-[calc(100vh-80px)] flex items-center justify-center p-6 bg-[#121212]">
            <div className="max-w-2xl w-full bg-[#161616]/50 border border-white/5 rounded-2xl p-10 shadow-2xl">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-white flex items-center gap-3">
                        <UserPlusIcon className="w-8 h-8 text-[#FE5D26]" />
                        Register New Patient
                    </h1>
                    <p className="text-gray-500 mt-2">Introduceți datele clinice pentru noul record medical.</p>
                </div>

                <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="md:col-span-2">
                        <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2">Patient Full Name</label>
                        <div className="relative">
                            <input
                                required
                                name="name"
                                type="text"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="ex: John Doe"
                                className="w-full bg-[#1A1A1A] border border-white/5 rounded-xl py-3 px-4 text-gray-200 outline-none focus:border-[#FE5D26]/50 transition-all pl-11"
                            />
                            <IdentificationIcon className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-gray-600" />
                        </div>
                    </div>

                    <div>
                        <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2">Age</label>
                        <div className="relative">
                            <input
                                required
                                name="age"
                                type="number"
                                min="1"
                                value={formData.age}
                                onChange={handleChange}
                                placeholder="34"
                                className="w-full bg-[#1A1A1A] border border-white/5 rounded-xl py-3 px-4 text-gray-200 outline-none focus:border-[#FE5D26]/50 transition-all pl-11"
                            />
                            <CalendarIcon className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-gray-600" />
                        </div>
                    </div>

                    <div>
                        <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2">Medical ID</label>
                        <div className="relative">
                            <input
                                required
                                name="patient_id"
                                type="text"
                                value={formData.patient_id}
                                onChange={handleChange}
                                placeholder="#CL-0000"
                                className="w-full bg-[#1A1A1A] border border-white/5 rounded-xl py-3 px-4 text-gray-200 outline-none focus:border-[#FE5D26]/50 transition-all pl-11"
                            />
                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600 font-bold">#</span>
                        </div>
                    </div>

                    <div className="md:col-span-1">
                        <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2">Assign Doctor</label>
                        <div className="relative">
                            <select
                                required
                                name="doctor_id"
                                value={formData.doctor_id}
                                onChange={handleChange}
                                className="w-full bg-[#1A1A1A] border border-white/5 rounded-xl py-3 px-4 text-gray-200 outline-none focus:border-[#FE5D26]/50 transition-all pl-11 appearance-none cursor-pointer"
                            >
                                <option value="" disabled>Select Doctor</option>
                                {doctors.map(doc => (
                                    <option key={doc.id} value={doc.id}>{doc.name}</option>
                                ))}
                            </select>
                            <UserGroupIcon className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-gray-600" />
                        </div>
                    </div>

                    <div className="md:col-span-1">
                        <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2">Initial Status</label>
                        <div className="relative">
                            <select
                                name="status"
                                value={formData.status}
                                onChange={handleChange}
                                className="w-full bg-[#1A1A1A] border border-white/5 rounded-xl py-3 px-4 text-gray-200 outline-none focus:border-[#FE5D26]/50 transition-all pl-11 appearance-none cursor-pointer"
                            >
                                <option value="Pending Upload">Pending Upload</option>
                                <option value="Processing">Processing</option>
                                <option value="Completed">Completed</option>
                            </select>
                            <CheckCircleIcon className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-gray-600" />
                        </div>
                    </div>

                    <div className="md:col-span-2">
                        <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2">Last Scan Date/Time</label>
                        <div className="relative">
                            <input
                                required
                                name="last_scan"
                                type="datetime-local"
                                value={formData.last_scan}
                                onChange={handleChange}
                                className="w-full bg-[#1A1A1A] border border-white/5 rounded-xl py-3 px-4 text-gray-200 outline-none focus:border-[#FE5D26]/50 transition-all pl-11 text-sm [color-scheme:dark]"
                            />
                            <ClockIcon className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-gray-600" />
                        </div>
                    </div>

                    <div className="md:col-span-2 mt-4">
                        <button
                            type="submit"
                            className="w-full bg-[#FE5D26] hover:bg-[#e45222] text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-[#FE5D26]/10 flex items-center justify-center gap-2"
                        >
                            <UserPlusIcon className="w-5 h-5" />
                            Create Patient Record
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default CreatePatient;
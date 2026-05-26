import React from 'react';
import {
    MagnifyingGlassIcon,
    ArrowsPointingOutIcon,
    ArrowUpTrayIcon,
    PencilSquareIcon,
    ChevronRightIcon
} from '@heroicons/react/24/outline';

const PatientDetails = () => {
    return (
        <div className="min-h-screen bg-[#121212] text-white font-sans p-12">
            <main className="max-w-[1500px] mx-auto">

                <div className="flex justify-between items-start mb-14">
                    <div>
                        <div className="flex items-center gap-3 text-[10px] font-bold tracking-[0.2em] uppercase mb-5">
                            <span className="text-gray-600">Medical Id</span>
                            <span className="text-[#4FA5E8]">#CL-8829-X</span>
                            <span className="text-gray-800">•</span>
                            <span className="text-gray-600 font-bold">Active Observation</span>
                        </div>
                        <h1 className="text-5xl font-semibold mb-10 tracking-tight">Elena Vancea</h1>

                        <div className="flex gap-16">
                            <div>
                                <p className="text-[10px] font-bold text-gray-600 uppercase tracking-widest mb-1.5">Age</p>
                                <p className="text-base font-medium text-gray-200">58 Years</p>
                            </div>
                            <div>
                                <p className="text-[10px] font-bold text-gray-600 uppercase tracking-widest mb-1.5">Patient ID</p>
                                <p className="text-base font-medium text-gray-200 tracking-tight">P-9120-XT</p>
                            </div>
                            <div>
                                <p className="text-[10px] font-bold text-gray-600 uppercase tracking-widest mb-1.5">Last Scan</p>
                                <p className="text-base font-medium text-gray-200">Oct 24, 2023</p>
                            </div>
                        </div>
                    </div>

                    <div className="flex gap-3">
                        <button className="px-6 py-3.5 bg-[#1A1A1A] border border-white/5 rounded-xl text-xs font-bold hover:bg-[#222] transition-all text-gray-300">
                            Download Report
                        </button>
                        <button className="px-7 py-3.5 bg-[#FE5D26] rounded-xl text-xs font-bold hover:bg-[#e45222] transition-all shadow-lg shadow-[#FE5D26]/10">
                            Start Evaluation
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-12 gap-8 mb-8">

                    <div className="col-span-8 bg-[#161616] rounded-2xl border border-white/5 p-10 flex flex-col justify-between min-h-[640px]">
                        <div>
                            <div className="flex justify-between items-start mb-12">
                                <div>
                                    <p className="text-[10px] font-bold text-gray-600 uppercase tracking-[0.2em] mb-1.5 text-balance">Diagnostic Canvas</p>
                                    <h3 className="text-xl font-bold tracking-tight">Anatomical Mapping</h3>
                                </div>
                                <div className="flex gap-2">
                                    <button className="p-2.5 bg-[#1C1C1C] border border-white/10 rounded-lg text-gray-500 hover:text-white transition-colors">
                                        <ArrowsPointingOutIcon className="w-5 h-5" />
                                    </button>
                                    <button className="p-2.5 bg-[#1C1C1C] border border-white/10 rounded-lg text-gray-500 hover:text-white transition-colors">
                                        <MagnifyingGlassIcon className="w-5 h-5" />
                                    </button>
                                </div>
                            </div>

                            <div className="flex justify-center gap-16 py-10">
                                <div className="w-36 h-144 border-[4px] border-[#5B4139] rounded-t-[100px] rounded-b-[40px] relative bg-gradient-to-b from-white/[0.02] to-transparent">
                                    <div className="absolute top-1/4 left-1/3 w-4 h-4 bg-[#FF3D00] rounded-full shadow-[0_0_20px_rgba(255,61,0,0.9)] border-2 border-white/20"></div>
                                </div>
                                <div className="w-36 h-144 border-[4px] border-[#5B4139] rounded-t-[100px] rounded-b-[40px] relative bg-gradient-to-b from-white/[0.02] to-transparent">
                                    <div className="absolute top-1/2 right-1/4 w-4 h-4 bg-[#00E5FF] rounded-full shadow-[0_0_20px_rgba(0,229,255,0.9)] border-2 border-white/20"></div>
                                </div>
                            </div>
                        </div>

                        <div className="flex justify-between text-[10px] font-bold text-gray-600 uppercase tracking-[0.2em] pt-10 border-t border-white/5">
                            <div className="flex gap-10">
                                <span className="flex items-center gap-2 tracking-tighter"><div className="w-1.5 h-1.5 bg-gray-700 rounded-full"></div> Iohexol 350 Contrast</span>
                                <span className="flex items-center gap-2 tracking-tighter"><div className="w-1.5 h-1.5 bg-gray-700 rounded-full"></div> 0.625 mm Thickness</span>
                            </div>
                            <div className="text-gray-500 tracking-tighter">
                                AI Confidence: <span className="text-white">98.2%</span>
                            </div>
                        </div>
                    </div>

                    <div className="col-span-4 flex flex-col gap-8">

                        <div className="bg-[#161616] rounded-2xl border border-white/5 p-10">
                            <p className="text-[10px] font-bold text-gray-600 uppercase tracking-[0.2em] mb-8">Nodule Inventory</p>

                            <div className="space-y-4">
                                <div className="p-5 bg-[#1C1C1C] rounded-xl border border-white/5 border-l-4 border-l-[#FE5D26] group cursor-pointer hover:bg-[#222] transition-all">
                                    <div className="flex justify-between items-center mb-4">
                                        <h4 className="font-bold text-sm text-gray-200">Nodule A-1</h4>
                                        <span className="text-[9px] bg-[#FE5D26]/10 text-[#FE5D26] px-2 py-0.5 rounded font-black uppercase tracking-tighter">High Risk</span>
                                    </div>
                                    <div className="grid grid-cols-3 gap-2 text-[9px] font-bold text-gray-500 uppercase tracking-[0.1em]">
                                        <div><p className="mb-1 opacity-60">Vol:</p><p className="text-gray-300">1,240 mm³</p></div>
                                        <div><p className="mb-1 opacity-60">Diam:</p><p className="text-gray-300">12.4 mm</p></div>
                                        <div><p className="mb-1 opacity-60">Pos:</p><p className="text-gray-300">X: 42, Y: 112</p></div>
                                    </div>
                                </div>

                                <div className="p-5 bg-[#1C1C1C] rounded-xl border border-white/5 group cursor-pointer hover:bg-[#222] transition-all">
                                    <div className="flex justify-between items-center mb-4">
                                        <h4 className="font-bold text-sm text-gray-400">Nodule B-2</h4>
                                        <span className="text-[9px] bg-gray-800/50 text-gray-600 px-2 py-0.5 rounded font-black uppercase tracking-tighter">Stable</span>
                                    </div>
                                    <div className="grid grid-cols-3 gap-2 text-[9px] font-bold text-gray-500 uppercase tracking-[0.1em]">
                                        <div><p className="mb-1 opacity-60">Vol:</p><p className="text-gray-300">142 mm³</p></div>
                                        <div><p className="mb-1 opacity-60">Diam:</p><p className="text-gray-300">4.8 mm</p></div>
                                        <div><p className="mb-1 opacity-60">Pos:</p><p className="text-gray-300">X: 122, Y: 88</p></div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="bg-[#161616] rounded-2xl border border-white/5 p-10 flex flex-col flex-1">
                            <div className="flex justify-between items-center mb-8">
                                <p className="text-[10px] font-bold text-gray-600 uppercase tracking-[0.2em]">Clinical Notes</p>
                                <PencilSquareIcon className="w-4 h-4 text-gray-700 hover:text-white cursor-pointer" />
                            </div>

                            <div className="flex-1">
                                <div className="bg-[#1C1C1C] p-5 rounded-xl border border-white/5">
                                    <div className="flex justify-between items-center mb-3">
                                        <div className="flex items-center gap-2">
                                            <div className="w-6 h-6 bg-[#401523] rounded-full flex items-center justify-center text-[10px] font-bold"></div>
                                            <span className="text-xs font-bold text-gray-300">Dr. Chen</span>
                                        </div>
                                        <span className="text-[10px] text-gray-700 font-bold">2h ago</span>
                                    </div>
                                    <p className="text-xs text-gray-500 leading-relaxed italic font-medium">
                                        "Nodule A-1 shows suspicious spiculated margins. Volumetric growth of 12% noted."
                                    </p>
                                </div>
                            </div>

                            <div className="mt-8 space-y-4">
                                <textarea
                                    placeholder="Type clinical observation..."
                                    className="w-full bg-[#1A1A1A] border border-white/5 rounded-xl p-4 text-xs outline-none focus:border-[#FE5D26]/20 min-h-[100px] resize-none text-gray-300"
                                />
                                <button className="w-full py-4 border border-white/10 rounded-xl text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-white/[0.03] transition-all text-gray-400">
                                    Post Entry
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="bg-[#161616]/40 border border-dashed border-white/10 rounded-2xl p-10 flex justify-between items-center group cursor-pointer hover:border-[#FE5D26]/20 transition-all">
                    <div className="flex items-center gap-6">
                        <div className="w-14 h-14 bg-[#1C1C1C] rounded-xl flex items-center justify-center border border-white/5 group-hover:text-[#FE5D26] transition-colors">
                            <ArrowUpTrayIcon className="w-6 h-6 text-gray-500" />
                        </div>
                        <div>
                            <h4 className="font-bold text-lg tracking-tight">Upload CT Scan</h4>
                            <p className="text-xs text-gray-600 font-medium tracking-tight">Support DICOM, NIfTI files only</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-2 text-[#FE5D26] font-bold text-[10px] uppercase tracking-widest">
                        Select Files <ChevronRightIcon className="w-4 h-4" />
                    </div>
                </div>
            </main >
        </div >
    );
};

export default PatientDetails;

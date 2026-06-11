import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
    MagnifyingGlassIcon,
    ArrowsPointingOutIcon,
    ArrowUpTrayIcon,
    PencilSquareIcon,
    ChevronRightIcon,
    XMarkIcon,
    PlusIcon,
    MinusIcon,
    ChevronLeftIcon,
    SparklesIcon
} from '@heroicons/react/24/outline';
import { apiFetch } from '../../utils/api';
import ReactMarkdown from 'react-markdown';

const PatientDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [patient, setPatient] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    const doctor = localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')) : null;

    // Stări pentru galerie
    const [currentGifIndex, setCurrentGifIndex] = useState(0);

    // Stări pentru Modal Zoom
    const [isZoomModalOpen, setIsZoomModalOpen] = useState(false);
    const [zoomLevel, setZoomLevel] = useState(1);

    // Stări pentru formulare (notițe / upload)
    const [noteText, setNoteText] = useState('');
    const [isUploading, setIsUploading] = useState(false);

    const [aiSummary, setAiSummary] = useState('');
    const [isLoadingAi, setIsLoadingAi] = useState(false);
    const [aiError, setAiError] = useState('');

    const handleGenerateAiSummary = async () => {
        setIsLoadingAi(true);
        setAiError('');
        try {
            // Apelăm direct API-ul folosind funcția ta, care adaugă automat token-ul și `/api/v1`
            const data = await apiFetch(`/patients/${id}/ai-summary`);

            // `data` va fi exact JSON-ul returnat de backend
            setAiSummary(data.summary);
        } catch (error) {
            // Folosim mesajul de eroare aruncat de `throw new Error(...)` din apiFetch-ul tău
            setAiError(error.message || 'Eroare la generarea rezumatului AI.');
        } finally {
            setIsLoadingAi(false);
        }
    };

    const fetchPatientData = async () => {
        try {
            const data = await apiFetch(`/patient/${id}`);
            setPatient(data);
        } catch (err) {
            console.error('Eroare la aducerea datelor:', err);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        if (id) fetchPatientData();
    }, [id]);

    const handleAddNote = async () => {
        if (!noteText.trim()) return;
        try {
            await apiFetch(`/note/${id}`, {
                method: 'POST',
                body: JSON.stringify({ note: noteText }),
            });
            setNoteText('');
            fetchPatientData(); // Reîncărcăm datele
        } catch (err) {
            alert('Eroare la adăugarea notiței: ' + err.message);
        }
    };

    const handleFileUpload = async (event) => {
        const files = event.target.files;
        if (!files || files.length === 0) return;

        // Validare: Trebuie să fie exact 2 fișiere
        if (files.length !== 2) {
            alert('Please select exactly 2 files: one .mhd file and its corresponding .raw file.');
            return;
        }

        let mhdFile = null;
        let rawFile = null;

        // Identificăm fișierele după extensie
        for (let i = 0; i < files.length; i++) {
            if (files[i].name.toLowerCase().endsWith('.mhd')) mhdFile = files[i];
            if (files[i].name.toLowerCase().endsWith('.raw')) rawFile = files[i];
        }

        // Verificăm dacă avem perechea completă
        if (!mhdFile || !rawFile) {
            alert('Validation failed: You must select one .mhd file and one .raw file.');
            return;
        }

        // Verificăm dacă numele fișierelor se potrivesc (opțional, dar recomandat clinic)
        const mhdBaseName = mhdFile.name.substring(0, mhdFile.name.lastIndexOf('.'));
        const rawBaseName = rawFile.name.substring(0, rawFile.name.lastIndexOf('.'));
        if (mhdBaseName !== rawBaseName) {
            alert('Warning: The filenames do not match. Ensure they belong to the same CT scan.');
            return;
        }

        setIsUploading(true);
        const formData = new FormData();
        formData.append('patient_id', id);
        formData.append('mhd_file', mhdFile);
        formData.append('raw_file', rawFile);

        try {
            await apiFetch('/scans/upload', {
                method: 'POST',
                body: formData,
            });
            alert('Both CT components uploaded successfully. AI processing started.');
            fetchPatientData();
        } catch (err) {
            alert('Upload error: ' + err.message);
        } finally {
            setIsUploading(false);
            // Resetăm input-ul pentru a permite re-upload-ul aceleiași imagini dacă e nevoie
            event.target.value = null;
        }
    };

    // Obținem doar nodulii care au un GIF generat
    const validGifs = patient?.nodules?.filter(n => n.gif_url) || [];
    console.log('Valid GIFs for this patient:', validGifs);

    // Funcție utilitară pentru a construi URL-ul imaginii din backend
    const getImageUrl = (path) => {
        if (!path) return '';
        if (path.startsWith('http')) return path;

        return `http://localhost:8000/api/render-gif?path=${encodeURIComponent(path)}`;
    };

    const handlePrevGif = () => {
        setCurrentGifIndex((prev) => (prev > 0 ? prev - 1 : validGifs.length - 1));
    };

    const handleNextGif = () => {
        setCurrentGifIndex((prev) => (prev < validGifs.length - 1 ? prev + 1 : 0));
    };

    const openZoomModal = () => {
        if (validGifs.length > 0) {
            setZoomLevel(1);
            setIsZoomModalOpen(true);
        }
    };

    if (isLoading || !patient) return <div className="text-white text-center p-20 font-bold tracking-widest uppercase text-xs">Loading clinical data...</div>;

    return (
        <div className="min-h-screen bg-[#121212] text-white font-sans p-12">
            <main className="max-w-[1500px] mx-auto relative">

                {/* MODAL PENTRU ZOOM */}
                {isZoomModalOpen && validGifs.length > 0 && (
                    <div className="fixed inset-0 z-50 bg-[#0a0a0a]/95 flex flex-col items-center justify-center backdrop-blur-sm">
                        {/* Bara de control sus */}
                        <div className="absolute top-6 right-8 flex items-center gap-4 z-50">
                            <div className="flex bg-[#1A1A1A] border border-white/10 rounded-lg p-1">
                                <button onClick={() => setZoomLevel(prev => Math.max(0.5, prev - 0.25))} className="p-2 hover:bg-white/10 rounded-md transition-all">
                                    <MinusIcon className="w-5 h-5 text-gray-400 hover:text-white" />
                                </button>
                                <div className="flex items-center px-4 text-xs font-bold text-gray-500">{(zoomLevel * 100).toFixed(0)}%</div>
                                <button onClick={() => setZoomLevel(prev => Math.min(4, prev + 0.25))} className="p-2 hover:bg-white/10 rounded-md transition-all">
                                    <PlusIcon className="w-5 h-5 text-gray-400 hover:text-white" />
                                </button>
                            </div>
                            <button onClick={() => setIsZoomModalOpen(false)} className="p-3 bg-[#FE5D26]/10 hover:bg-[#FE5D26] text-[#FE5D26] hover:text-white border border-[#FE5D26]/20 rounded-lg transition-all">
                                <XMarkIcon className="w-6 h-6" />
                            </button>
                        </div>

                        {/* Container cu overflow pentru scroll când e dat zoom in */}
                        <div className="w-full h-full overflow-auto flex items-center justify-center">
                            <img
                                src={getImageUrl(validGifs[currentGifIndex].gif_url)}
                                alt={`Nodul ${currentGifIndex + 1}`}
                                style={{ transform: `scale(${zoomLevel})`, transformOrigin: 'center center', transition: 'transform 0.2s ease-out' }}
                                className="max-w-4xl max-h-[80vh] object-contain rounded-xl shadow-2xl"
                            />
                        </div>
                    </div>
                )}

                <div className="flex justify-between items-start mb-14">
                    <div>
                        <div className="flex items-center gap-3 text-[10px] font-bold tracking-[0.2em] uppercase mb-5">
                            <span className="text-gray-600">Medical Id</span>
                            <span className="text-[#4FA5E8]">{patient.patient_id}</span>
                            <span className="text-gray-800">•</span>
                            <span className="text-gray-600 font-bold">{patient.status}</span>
                        </div>
                        <h1 className="text-5xl font-semibold mb-10 tracking-tight">{patient.name}</h1>

                        <div className="flex gap-16">
                            <div>
                                <p className="text-[10px] font-bold text-gray-600 uppercase tracking-widest mb-1.5">Age</p>
                                <p className="text-base font-medium text-gray-200">{patient.age} Years</p>
                            </div>
                            <div>
                                <p className="text-[10px] font-bold text-gray-600 uppercase tracking-widest mb-1.5">Doctor Assigned</p>
                                <p className="text-base font-medium text-gray-200 tracking-tight">{patient.doctor ? `Dr. ${patient.doctor.last_name}` : 'Unassigned'}</p>
                            </div>
                            <div>
                                <p className="text-[10px] font-bold text-gray-600 uppercase tracking-widest mb-1.5">Last Scan</p>
                                <p className="text-base font-medium text-gray-200">{patient.last_scan ? new Date(patient.last_scan).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : 'No scan'}</p>
                            </div>
                        </div>
                    </div>

                    <div className="flex gap-3">
                        <button onClick={() => navigate('/patients')} className="px-6 py-3.5 bg-[#FE5D26] border border-white/5 hover:bg-[#e45222] rounded-xl text-xs font-bold hover:bg-[#222] transition-all text-gray-300">
                            Back to List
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

                                    {/* Butonul de Lupa deschide modalul de zoom */}
                                    <button onClick={openZoomModal} className="p-2.5 bg-[#1C1C1C] border border-white/10 rounded-lg text-gray-500 hover:text-[#FE5D26] transition-colors">
                                        <MagnifyingGlassIcon className="w-5 h-5" />
                                    </button>
                                </div>
                            </div>

                            {/* GALERIE IMAGINI (Înlocuiește elementele CSS) */}
                            <div className="flex justify-center items-center py-10 relative w-full h-[400px]">
                                {validGifs.length > 0 ? (
                                    <>
                                        {/* Săgeată stânga */}
                                        {validGifs.length > 1 && (
                                            <button onClick={handlePrevGif} className="absolute left-0 p-3 bg-black/50 hover:bg-[#FE5D26] rounded-full border border-white/10 transition-all z-10 text-white">
                                                <ChevronLeftIcon className="w-6 h-6" />
                                            </button>
                                        )}

                                        <div className="w-full h-full flex flex-col items-center justify-center cursor-zoom-in" onClick={openZoomModal}>
                                            <img
                                                src={getImageUrl(validGifs[currentGifIndex].gif_url)}
                                                alt="Nodul Segmentat"
                                                className="max-h-full max-w-full object-contain rounded-xl shadow-lg border border-white/5"
                                            />
                                            <div className="mt-4 flex gap-2">
                                                {validGifs.map((_, i) => (
                                                    <div key={i} className={`w-2 h-2 rounded-full transition-all ${i === currentGifIndex ? 'bg-[#FE5D26] scale-125' : 'bg-gray-600'}`} />
                                                ))}
                                            </div>
                                        </div>

                                        {/* Săgeată dreapta */}
                                        {validGifs.length > 1 && (
                                            <button onClick={handleNextGif} className="absolute right-0 p-3 bg-black/50 hover:bg-[#FE5D26] rounded-full border border-white/10 transition-all z-10 text-white">
                                                <ChevronRightIcon className="w-6 h-6" />
                                            </button>
                                        )}
                                    </>
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center border border-dashed border-white/10 rounded-xl bg-white/[0.01]">
                                        <p className="text-gray-500 text-sm font-bold uppercase tracking-widest">
                                            {patient.status === 'Processing' ? 'CT Scan in processing...' : 'No segmentations available'}
                                        </p>
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className="flex justify-between text-[10px] font-bold text-gray-600 uppercase tracking-[0.2em] pt-10 border-t border-white/5">
                            <div className="flex gap-10">
                                <span className="flex items-center gap-2 tracking-tighter"><div className="w-1.5 h-1.5 bg-gray-700 rounded-full"></div> Iohexol 350 Contrast</span>
                                <span className="flex items-center gap-2 tracking-tighter"><div className="w-1.5 h-1.5 bg-gray-700 rounded-full"></div> 0.625 mm Thickness</span>
                            </div>
                            <div className="text-gray-500 tracking-tighter">
                                AI Confidence: <span className="text-white">
                                    {validGifs.length > 0 && validGifs[currentGifIndex].confidance
                                        ? `${(validGifs[currentGifIndex].confidance * 100).toFixed(1)}%`
                                        : 'N/A'}
                                </span>
                            </div>
                        </div>
                    </div>

                    <div className="col-span-4 flex flex-col gap-8">

                        <div className="bg-[#161616] rounded-2xl border border-white/5 p-10">
                            <div className="flex justify-between items-center mb-8">
                                <p className="text-[10px] font-bold text-gray-600 uppercase tracking-[0.2em]">Nodule Inventory</p>
                                <span className="text-[10px] bg-[#222] text-gray-400 px-2 py-1 rounded-md font-bold">{patient.nodules?.length || 0} found</span>
                            </div>

                            <div className="space-y-4 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                                {patient.nodules && patient.nodules.map((nodule, index) => (
                                    <div
                                        key={nodule.id}
                                        onClick={() => {
                                            // Când dai click pe inventar, schimbă și imaginea din stânga
                                            const gifIndex = validGifs.findIndex(g => g.id === nodule.id);
                                            if (gifIndex !== -1) setCurrentGifIndex(gifIndex);
                                        }}
                                        className={`p-5 bg-[#1C1C1C] rounded-xl border border-white/5 group cursor-pointer hover:bg-[#222] transition-all
                                        ${nodule.risk_status === 'high' ? 'border-l-4 border-l-[#FE5D26]' : ''}
                                        ${validGifs[currentGifIndex]?.id === nodule.id ? 'ring-1 ring-[#FE5D26]/50 bg-[#222]' : ''}`}
                                    >
                                        <div className="flex justify-between items-center mb-4">
                                            <h4 className={`font-bold text-sm ${validGifs[currentGifIndex]?.id === nodule.id ? 'text-[#FE5D26]' : 'text-gray-200'}`}>
                                                {nodule.nodule_name || `Nodule ${index + 1}`}
                                            </h4>
                                            <span className={`text-[9px] px-2 py-0.5 rounded font-black uppercase tracking-tighter ${nodule.risk_status === 'high' ? 'bg-[#FE5D26]/10 text-[#FE5D26]' : 'bg-gray-800/50 text-gray-600'}`}>
                                                {nodule.risk_status || 'Stable'}
                                            </span>
                                        </div>
                                        <div className="grid grid-cols-3 gap-2 text-[9px] font-bold text-gray-500 uppercase tracking-[0.1em]">
                                            <div><p className="mb-1 opacity-60">Vol:</p><p className="text-gray-300">{nodule.volume || '--'} mm³</p></div>
                                            <div><p className="mb-1 opacity-60">Diam:</p><p className="text-gray-300">{nodule.diameter || '--'} mm</p></div>
                                            <div><p className="mb-1 opacity-60">Pos:</p><p className="text-gray-300 truncate" title={nodule.coordonates}>{nodule.coordonates || 'N/A'}</p></div>
                                        </div>
                                    </div>
                                ))}
                                {(!patient.nodules || patient.nodules.length === 0) && (
                                    <p className="text-xs font-bold text-gray-600 italic">No nodules documented yet.</p>
                                )}
                            </div>
                        </div>

                        <div className="bg-[#161616] rounded-2xl border border-white/5 p-10 flex flex-col flex-1">
                            <div className="flex justify-between items-center mb-8">
                                <p className="text-[10px] font-bold text-gray-600 uppercase tracking-[0.2em]">Clinical Notes</p>
                            </div>

                            <div className="flex-1 space-y-4 max-h-[250px] overflow-y-auto pr-2 custom-scrollbar">
                                {patient.notes && patient.notes.map((note) => (
                                    <div key={note.id} className="bg-[#1C1C1C] p-5 rounded-xl border border-white/5">
                                        <div className="flex justify-between items-center mb-3">
                                            <div className="flex items-center gap-2">
                                                <div
                                                    className="w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold text-white shadow-sm"
                                                    style={{ backgroundColor: doctor?.color || '#be3663' }}
                                                >
                                                    {doctor?.last_name ? doctor.last_name[0] : 'D'}
                                                </div>
                                                <span className="text-xs font-bold text-gray-300">Dr. {doctor?.last_name || 'System'}</span>
                                            </div>
                                            <span className="text-[10px] text-gray-700 font-bold">
                                                {new Date(note.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                                            </span>
                                        </div>
                                        <p className="text-xs text-gray-500 leading-relaxed italic font-medium whitespace-pre-wrap">
                                            "{note.note}"
                                        </p>
                                    </div>
                                ))}
                                {(!patient.notes || patient.notes.length === 0) && (
                                    <p className="text-xs font-bold text-gray-600 italic">No clinical observations recorded.</p>
                                )}
                            </div>

                            <div className="mt-8 space-y-4 pt-4 border-t border-white/5">
                                <textarea
                                    value={noteText}
                                    onChange={(e) => setNoteText(e.target.value)}
                                    placeholder="Type clinical observation..."
                                    className="w-full bg-[#1A1A1A] border border-white/5 rounded-xl p-4 text-xs outline-none focus:border-[#FE5D26]/50 min-h-[100px] resize-none text-gray-300 transition-all"
                                />
                                <button
                                    onClick={handleAddNote}
                                    disabled={!noteText.trim()}
                                    className="w-full py-4 border border-white/10 rounded-xl text-[10px] font-bold uppercase tracking-[0.2em] bg-white/[0.01] hover:bg-white/[0.03] disabled:opacity-50 disabled:cursor-not-allowed transition-all text-gray-400 hover:text-white"
                                >
                                    Post Entry
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <label className={`bg-[#161616]/40 border border-dashed ${isUploading ? 'border-[#FE5D26] animate-pulse' : 'border-white/10'} rounded-2xl p-10 flex justify-between items-center group cursor-pointer hover:border-[#FE5D26]/30 transition-all`}>
                    <div className="flex items-center gap-6">
                        <div className="w-14 h-14 bg-[#1C1C1C] rounded-xl flex items-center justify-center border border-white/5 group-hover:text-[#FE5D26] transition-colors">
                            <ArrowUpTrayIcon className={`w-6 h-6 ${isUploading ? 'text-[#FE5D26]' : 'text-gray-500'}`} />
                        </div>
                        <div>
                            <h4 className="font-bold text-lg tracking-tight">Upload CT Scan</h4>
                            <p className="text-xs text-gray-600 font-medium tracking-tight">Support MHD, RAW files only</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-2 text-[#FE5D26] font-bold text-[10px] uppercase tracking-widest">
                        {isUploading ? 'Uploading & Processing...' : 'Select Files'} <ChevronRightIcon className="w-4 h-4" />
                    </div>
                    <input
                        type="file"
                        multiple // Permite selectarea mai multor fișiere în fereastra de Windows
                        className="hidden"
                        onChange={handleFileUpload}
                        accept=".mhd,.raw"
                        disabled={isUploading}
                    />
                </label>

                {/* Secțiunea AI integrată în tema dark */}
                <div className="mt-8 bg-[#161616] rounded-2xl border border-white/5 p-10">
                    <div className="flex justify-between items-start md:items-center flex-col md:flex-row gap-4 mb-8">
                        <div>
                            <p className="text-[10px] font-bold text-[#FE5D26] uppercase tracking-[0.2em] mb-1.5">
                                Sistem Inteligent (LLAMA 3)
                            </p>
                            <h3 className="text-xl font-bold tracking-tight text-white">
                                Rezumat Clinic AI
                            </h3>
                            <p className="mt-2 text-xs text-gray-500 font-medium">
                                Generează un raport automatizat pe baza volumelor nodulilor și a notițelor medicale.
                            </p>
                        </div>

                        <button
                            onClick={handleGenerateAiSummary}
                            disabled={isLoadingAi}
                            className={`px-6 py-3.5 border rounded-xl text-xs font-bold uppercase tracking-widest transition-all ${
                                isLoadingAi
                                    ? 'bg-[#1C1C1C] border-white/5 text-gray-600 cursor-not-allowed animate-pulse'
                                    : 'bg-[#FE5D26] border-white/5 text-gray-200 hover:bg-[#e45222] hover:text-white'
                            }`}
                        >
                            {isLoadingAi ? 'Se analizează...' : 'Generează Raport AI'}
                        </button>
                    </div>

                    {/* Mesaj de eroare */}
                    {aiError && (
                        <div className="px-5 py-4 bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-bold rounded-xl mb-4">
                            {aiError}
                        </div>
                    )}

                    {/* Rezultatul generat */}
                    {aiSummary && (
                        <div className="p-6 md:p-8 bg-[#1A1A1A] rounded-xl border border-white/5 relative group">
                            {/* Un mic icon decorativ sus în dreapta */}
                            <div className="absolute top-6 right-6 opacity-20 group-hover:opacity-100 transition-opacity">
                                <SparklesIcon className="w-5 h-5 text-[#FE5D26]" />
                            </div>

                            {/* Am adăugat <ReactMarkdown> aici */}
                            <div className="prose prose-invert max-w-none text-sm text-gray-300 leading-relaxed font-medium">
                                <ReactMarkdown>
                                    {aiSummary}
                                </ReactMarkdown>
                            </div>
                        </div>
                    )}
                </div>
                {/* End Secțiune AI */}

            </main >
        </div >
    );
};

export default PatientDetails;

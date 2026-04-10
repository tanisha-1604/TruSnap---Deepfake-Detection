import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

function UploadDashboard() {
    const [selectedFile, setSelectedFile] = useState(null);
    const [previewUrl, setPreviewUrl] = useState(null);
    const navigate = useNavigate();

    const handleFileChange = (e) => {
        if (e.target.files && e.target.files.length > 0) {
            const file = e.target.files[0];
            setSelectedFile(file);
            setPreviewUrl(URL.createObjectURL(file));
        }
    };

    const handleAnalyze = () => {
        if (!selectedFile) return;

        // Pass file to AnalyzingScreen
        navigate('/analyzing', { state: { file: selectedFile } });
    };

    const clearSelection = (e) => {
        e.stopPropagation(); // prevent triggering upload dialog
        setSelectedFile(null);
        setPreviewUrl(null);
    };

    return (
        <div className="bg-surface-container-lowest pb-10">
            {/* TopNavBar */}
            <nav className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-10 py-4 bg-[#0e0e0e]/40 backdrop-blur-xl shadow-[0px_10px_30px_rgba(51,103,255,0.08)]">
                <div className="flex items-center gap-8">
                    <span className="text-2xl font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-[#94aaff] to-[#cb7bff] headline-font">TruSnap</span>
                    <div className="hidden md:flex gap-6">
                        <Link className="text-[#ababab] hover:text-[#81ecff] transition-colors duration-400 Inter label-md uppercase tracking-widest text-xs" to="/upload">Dashboard</Link>
                        <Link className="text-[#ababab] hover:text-[#81ecff] transition-colors duration-400 Inter label-md uppercase tracking-widest text-xs" to="/history">History</Link>
                        <Link className="text-[#ababab] hover:text-[#81ecff] transition-colors duration-400 Inter label-md uppercase tracking-widest text-xs" to="/methodology">Methodology</Link>
                        <Link className="text-[#ababab] hover:text-[#81ecff] transition-colors duration-400 Inter label-md uppercase tracking-widest text-xs" to="/support">Support</Link>
                    </div>
                </div>
                <div className="flex items-center gap-6">
                    <div className="flex gap-4 items-center">
                        <span className="material-symbols-outlined text-[#ababab] hover:text-[#81ecff] cursor-pointer" data-icon="notifications">notifications</span>
                        <span className="material-symbols-outlined text-[#ababab] hover:text-[#81ecff] cursor-pointer" data-icon="settings">settings</span>
                    </div>
                    <button className="bg-gradient-to-r from-[#94aaff] to-[#cb7bff] text-on-primary px-6 py-2 rounded-lg font-bold hover:scale-105 transition-transform duration-300">Scan Now</button>
                    <img alt="User Profile" className="w-10 h-10 rounded-full border border-outline-variant/30" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBhGn_FynBVN0khelbP0GCTOLIyLAxmeRHst4_Lct4fMTzbF9JXI8ewTUdtvF0D6nC42lV_WkGjjylrKXXzBPC6wLbyyE3Y34ADKQv6JRAr69K7QvxyeVz0LTYOHfabXnErUHIUgM7-hGl7gYbiowXDLy7grdHjbc5djoE295WFo5dMhoO7SbLZXjrNPxlpUTvfKbapF8_muTuuwNe10NrJhQaWO6eGTUW-8QSPwZ_Knc2a8IiN-Bn5DD7iqOVhQwYorqv3_UGdk_w"/>
                </div>
            </nav>

            {/* Hero Section / Background Elements */}
            <main className="relative min-h-screen flex flex-col items-center justify-center pt-24 px-6">
                <div className="absolute inset-0 grid-pattern pointer-events-none"></div>
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-dim/10 rounded-full blur-[120px] pointer-events-none"></div>
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-[120px] pointer-events-none"></div>
                
                {/* Foreground Content */}
                <div className="z-10 text-center max-w-4xl w-full">
                    <div className="inline-block px-3 py-1 mb-6 rounded-full border border-outline-variant/20 bg-surface-container-low/50 backdrop-blur-md">
                        <span className="text-[10px] uppercase tracking-[0.2em] text-tertiary headline-font font-bold">Neural Verification Engine v4.2</span>
                    </div>
                    <h1 className="text-5xl md:text-7xl font-bold headline-font tracking-tighter mb-6 bg-clip-text text-transparent bg-gradient-to-b from-white to-[#ababab]">
                        Unmask the <span className="text-primary italic">Synthetic</span>
                    </h1>
                    <p className="text-on-surface-variant max-w-2xl mx-auto mb-12 Inter text-lg leading-relaxed">
                        Forensic-grade image analysis to detect AI generation, manipulation, and digital tampering with clinical precision.
                    </p>

                    {/* Upload Area */}
                    <div className="relative group max-w-xl mx-auto">
                        <div className="absolute -inset-1 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
                        <label className="relative flex flex-col items-center justify-center p-12 border-2 border-dashed border-outline-variant/30 rounded-xl bg-surface-container-low/40 backdrop-blur-xl hover:border-primary-dim/50 transition-all cursor-pointer">
                            <input type="file" className="hidden" onChange={handleFileChange} />
                            
                            {/* State: Empty */}
                            <div className={`flex flex-col items-center w-full ${selectedFile ? 'hidden' : ''}`} id="upload-empty-state">
                                <div className="w-16 h-16 rounded-full bg-surface-container-high flex items-center justify-center mb-6 border border-outline-variant/20">
                                    <span className="material-symbols-outlined text-primary text-3xl" data-icon="cloud_upload">cloud_upload</span>
                                </div>
                                <h3 className="text-xl font-medium mb-2 headline-font">Drag &amp; drop forensic data</h3>
                                <p className="text-on-surface-variant text-sm mb-6">Accepts JPG, PNG, or TIFF (Max 25MB)</p>
                                <div className="px-6 py-2 bg-surface-container-high hover:bg-surface-bright text-on-surface rounded-lg border border-outline-variant/40 transition-all text-sm font-medium">Browse Files</div>
                            </div>
                            
                            {/* State: Selected */}
                            <div className={`flex-col items-center w-full ${selectedFile ? 'flex' : 'hidden'}`} id="upload-preview-state">
                                <div className="relative w-full aspect-video rounded-lg overflow-hidden border border-outline-variant/30 mb-6 bg-surface-container-lowest">
                                    <img alt="Forensic Preview" className="w-full h-full object-cover" id="preview-image" src={previewUrl || "https://lh3.googleusercontent.com/aida-public/AB6AXuCKcVNJGbIiXpGPdCQNdXqEPCrCZqfya-St2EPo39a13Q06pYl-RwOxEUtcdSQaLUiA4VLVaTHlMj1eZfET8wjkwEvRrLxULu89waiGWB7QsKeuicXiEGnpzEmzWeZWq5sX17n2uC0pUQ176hKh-yG8JFLhCQtYVNwT3IqNW1NzlpmJ6CmB6EB4VAIU2-WLv5L20xK7SlrBUQcCNwVCo0Ac-TEs6mG_pU2cdaRlTFRPa2vBlXZjfZarPiKZcl3_FHfAY3R4P35XZ6A"} />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                                    <button onClick={clearSelection} type="button" className="absolute top-4 right-4 p-2 bg-black/60 hover:bg-error/80 backdrop-blur-md rounded-full transition-all group/btn" id="remove-image">
                                        <span className="material-symbols-outlined text-white text-lg" data-icon="close">close</span>
                                    </button>
                                </div>
                                <div className="flex items-center gap-3 mb-8 w-full justify-start px-2">
                                    <span className="material-symbols-outlined text-tertiary" data-icon="check_circle">check_circle</span>
                                    <div className="text-left">
                                        <p className="text-sm font-medium headline-font" id="filename-text">{selectedFile?.name || 'forensic_analysis_01.jpg'}</p>
                                        <p className="text-[10px] text-on-surface-variant uppercase tracking-widest">File Ready for processing</p>
                                    </div>
                                </div>
                            </div>
                        </label>
                    </div>

                    {/* Action Button */}
                    <div className="mt-10">
                        <button 
                            onClick={handleAnalyze}
                            disabled={!selectedFile}
                            className="group relative px-12 py-4 rounded-xl font-bold headline-font text-lg transition-all cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed disabled:grayscale overflow-hidden" 
                            id="analyze-button">
                            <span className="absolute inset-0 bg-gradient-to-r from-primary to-secondary"></span>
                            <span className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                            <span className="relative flex items-center gap-3 text-on-primary">
                                <span className="material-symbols-outlined" data-icon="biotech">biotech</span>
                                Analyze Image
                            </span>
                            {/* Shadow Glow */}
                            <div className="absolute -inset-4 bg-primary-dim/20 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
                        </button>
                    </div>
                </div>

                {/* Tech Stats / Bento Hint */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-32 w-full max-w-7xl mb-24">
                    <div className="p-8 rounded-2xl bg-surface-container-low/40 backdrop-blur-md border border-outline-variant/10 hover:border-primary/20 transition-all">
                        <div className="flex items-center gap-4 mb-4">
                            <span className="material-symbols-outlined text-primary" data-icon="memory">memory</span>
                            <h4 className="font-bold headline-font tracking-tight uppercase text-xs">Neural Engine</h4>
                        </div>
                        <p className="text-2xl font-bold headline-font mb-2">99.8% Recall</p>
                        <p className="text-sm text-on-surface-variant">Validated against adversarial synthesis models including Midjourney v6 and DALL-E 3.</p>
                    </div>
                    <div class="p-8 rounded-2xl bg-surface-container-low/40 backdrop-blur-md border border-outline-variant/10 hover:border-primary/20 transition-all">
                        <div className="flex items-center gap-4 mb-4">
                            <span className="material-symbols-outlined text-secondary" data-icon="query_stats">query_stats</span>
                            <h4 className="font-bold headline-font tracking-tight uppercase text-xs">Detection Depth</h4>
                        </div>
                        <p className="text-2xl font-bold headline-font mb-2">Metadata Scan</p>
                        <p className="text-sm text-on-surface-variant">Complete reconstruction of camera EXIF data and sensor fingerprinting.</p>
                    </div>
                    <div className="p-8 rounded-2xl bg-surface-container-low/40 backdrop-blur-md border border-outline-variant/10 hover:border-primary/20 transition-all">
                        <div className="flex items-center gap-4 mb-4">
                            <span className="material-symbols-outlined text-tertiary" data-icon="encrypted">encrypted</span>
                            <h4 className="font-bold headline-font tracking-tight uppercase text-xs">Privacy Protocol</h4>
                        </div>
                        <p className="text-2xl font-bold headline-font mb-2">E2E Forensic</p>
                        <p className="text-sm text-on-surface-variant">Local-first analysis. Images are purged immediately after forensic report generation.</p>
                    </div>
                </div>
            </main>

            {/* Footer */}
            <footer className="w-full bg-[#000000] border-t border-[#484848]/15">
                <div className="w-full max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center px-10 py-12 gap-8">
                    <div className="flex flex-col gap-2">
                        <span className="text-lg font-bold headline-font text-[#FFFFFF]"><span style={{color: "rgb(68, 68, 68)", fontFamily: "Inter, sans-serif", fontSize: "14px", letterSpacing: "1.4px", textTransform: "uppercase"}}>TrUSnap</span></span>
                        <p className="Inter label-sm tracking-tight text-[#ababab] text-xs">© 2026 TruSnap. Forensic Grade Image Analysis.</p>
                    </div>
                    <div className="flex gap-8">
                        <a className="text-[#484848] hover:text-[#81ecff] transition-all text-xs uppercase tracking-widest Inter" href="#">Privacy Protocol</a>
                        <a className="text-[#484848] hover:text-[#81ecff] transition-all text-xs uppercase tracking-widest Inter" href="#">Terms of Service</a>
                        <a className="text-[#484848] hover:text-[#81ecff] transition-all text-xs uppercase tracking-widest Inter" href="#">API Access</a>
                    </div>
                </div>
            </footer>
        </div>
    );
}

export default UploadDashboard;

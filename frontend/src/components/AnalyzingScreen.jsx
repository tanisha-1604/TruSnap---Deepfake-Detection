import { useEffect, useState } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { analyzeImage } from '../api';

function AnalyzingScreen() {
    const location = useLocation();
    const navigate = useNavigate();
    const [connectionError, setConnectionError] = useState(false);

    useEffect(() => {
        const performAnalysis = async () => {
            const file = location.state?.file;
            
            if (!file) {
                navigate('/upload');
                return;
            }

            try {
                // Keep the UI visible for at least a standard interval so the 
                // beautiful scanning animations can be appreciated.
                await new Promise(resolve => setTimeout(resolve, 3000));
                
                const formData = new FormData();
                formData.append('file', file);
                
                const response = await analyzeImage(formData);
                navigate('/report', { state: { data: response.data || response } });
            } catch (error) {
                console.error("Analysis failed:", error);
                setConnectionError(true);
            }
        };

        performAnalysis();
    }, [location.state, navigate]);

    return (
        <div className="bg-surface-container-lowest font-body text-on-surface selection:bg-primary/30 h-screen flex flex-col overflow-hidden">
            {/* TopNavBar */}
            <header className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-10 py-4 bg-[#0e0e0e]/40 backdrop-blur-xl shadow-[0px_10px_30px_rgba(51,103,255,0.08)]">
                <div className="text-2xl font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-[#94aaff] to-[#cb7bff] font-headline">TruSnap</div>
                <nav className="hidden md:flex items-center space-x-10">
                    <Link className="font-label text-sm uppercase tracking-widest text-[#ababab] hover:text-[#81ecff] transition-colors duration-400" to="/upload">Dashboard</Link>
                    <Link className="font-label text-sm uppercase tracking-widest text-[#ababab] hover:text-[#81ecff] transition-colors duration-400" to="/history">History</Link>
                    <Link className="font-label text-sm uppercase tracking-widest text-[#ababab] hover:text-[#81ecff] transition-colors duration-400" to="/methodology">Methodology</Link>
                    <Link className="font-label text-sm uppercase tracking-widest text-[#ababab] hover:text-[#81ecff] transition-colors duration-400" to="/support">Support</Link>
                </nav>
                <div className="flex items-center space-x-6">
                    <div className="hidden sm:flex space-x-4 text-[#ababab]">
                        <span className="material-symbols-outlined cursor-pointer hover:text-[#81ecff] transition-all">notifications</span>
                        <span className="material-symbols-outlined cursor-pointer hover:text-[#81ecff] transition-all">settings</span>
                    </div>
                    <button 
                        onClick={() => navigate('/upload')}
                        className="px-6 py-2 bg-gradient-to-br from-primary to-secondary rounded-lg font-label text-xs uppercase tracking-widest text-on-primary font-bold shadow-[0_0_15px_rgba(148,170,255,0.3)] hover:scale-105 transition-transform duration-300">
                        Scan Now
                    </button>
                </div>
            </header>

            {/* Main Loading Canvas */}
            <main className="relative flex-grow flex items-center justify-center px-6">
                {/* Background Ambient Textures */}
                <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary-dim opacity-[0.03] rounded-full blur-[120px]"></div>
                    <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-secondary-dim opacity-[0.02] rounded-full blur-[100px]"></div>
                    {!connectionError && <div className="absolute inset-0 scanline-effect"></div>}
                </div>

                {/* Central Loading Component or Error Screen */}
                {!connectionError ? (
                    <div className="relative z-10 flex flex-col items-center">
                        {/* Large Forensic Ring */}
                        <div className="relative w-64 h-64 md:w-80 md:h-80 flex items-center justify-center">
                            {/* Outer Decorative Rings */}
                            <div className="absolute inset-0 border-[1px] border-outline-variant/20 rounded-full"></div>
                            <div className="absolute inset-4 border-[1px] border-primary/10 rounded-full animate-spin-slow"></div>
                            
                            {/* Main Glow Effect */}
                            <div className="absolute inset-12 bg-primary/10 rounded-full glow-pulse"></div>
                            
                            {/* Spinning Segmented Ring */}
                            <svg className="w-full h-full animate-spin-slow" viewBox="0 0 100 100">
                                <circle className="text-outline-variant/30" cx="50" cy="50" fill="none" r="46" stroke="currentColor" strokeWidth="0.5"></circle>
                                <circle className="text-primary" cx="50" cy="50" fill="none" r="46" stroke="currentColor" strokeDasharray="70 180" strokeLinecap="round" strokeWidth="2"></circle>
                                <circle className="text-secondary/40" cx="50" cy="50" fill="none" r="40" stroke="currentColor" strokeDasharray="2 15" strokeLinecap="round" strokeWidth="1"></circle>
                            </svg>

                            {/* Center Core */}
                            <div className="absolute flex flex-col items-center">
                                <span className="material-symbols-outlined text-5xl text-primary drop-shadow-[0_0_10px_rgba(148,170,255,0.8)]" style={{fontVariationSettings: "'FILL' 1"}}>
                                    radar
                                </span>
                                <div className="mt-2 font-headline text-xs font-bold tracking-[0.3em] text-primary/60 uppercase">Active Scan</div>
                            </div>
                        </div>

                        {/* Dynamic Status Area */}
                        <div className="mt-12 text-center max-w-md">
                            <div className="inline-flex items-center space-x-3 px-4 py-1.5 bg-surface-container-high rounded-full border border-outline-variant/10 mb-6">
                                <div className="w-2 h-2 rounded-full bg-tertiary shadow-[0_0_8px_#81ecff]"></div>
                                <span className="font-label text-[10px] uppercase tracking-[0.2em] text-on-surface-variant">Neural Core Online</span>
                            </div>
                            <div className="h-12 flex flex-col justify-center overflow-hidden">
                                <p className="font-headline text-2xl md:text-3xl font-light text-on-surface tracking-tight leading-tight">
                                    Analyzing visual patterns...
                                </p>
                            </div>
                            
                            <div className="mt-8 grid grid-cols-3 gap-8 w-full max-w-sm mx-auto">
                                <div className="flex flex-col">
                                    <span className="font-label text-[9px] uppercase tracking-widest text-[#484848] mb-1">Authenticity</span>
                                    <div className="h-1 bg-surface-container rounded-full overflow-hidden">
                                        <div className="h-full bg-primary w-2/3 shadow-[0_0_8px_rgba(148,170,255,0.4)]"></div>
                                    </div>
                                </div>
                                <div className="flex flex-col">
                                    <span className="font-label text-[9px] uppercase tracking-widest text-[#484848] mb-1">Artifacts</span>
                                    <div className="h-1 bg-surface-container rounded-full overflow-hidden">
                                        <div className="h-full bg-secondary w-1/2 shadow-[0_0_8px_rgba(203,123,255,0.4)]"></div>
                                    </div>
                                </div>
                                <div className="flex flex-col">
                                    <span className="font-label text-[9px] uppercase tracking-widest text-[#484848] mb-1">Signatures</span>
                                    <div className="h-1 bg-surface-container rounded-full overflow-hidden">
                                        <div className="h-full bg-tertiary w-3/4 shadow-[0_0_8px_rgba(129,236,255,0.4)]"></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="relative z-10 flex flex-col items-center max-w-md text-center p-12 bg-surface-container-low/40 backdrop-blur-xl border border-error/20 rounded-2xl">
                        <span className="material-symbols-outlined text-6xl text-error mb-4">wifi_off</span>
                        <h2 className="text-3xl font-headline font-bold text-error mb-4">Connection Error</h2>
                        <p className="text-on-surface-variant font-body mb-8">The neural link to the backend forensic engine was severed. Please ensure your backend application is running properly.</p>
                        <button 
                            onClick={() => navigate('/upload')}
                            className="bg-surface-container-high px-8 py-3 rounded-lg text-on-surface font-semibold hover:bg-surface-bright transition-all border border-outline-variant/30 flex items-center gap-2">
                            <span className="material-symbols-outlined text-sm">replay</span>
                            Try Again
                        </button>
                    </div>
                )}

                {/* Background Context Decorators */}
                {!connectionError && (
                    <div className="absolute bottom-32 left-10 hidden xl:block">
                        <div className="p-4 bg-surface-container-low/40 backdrop-blur-md rounded-lg border border-outline-variant/10">
                            <div className="flex items-center space-x-3 mb-3">
                                <div className="w-1.5 h-1.5 rounded-full bg-error animate-pulse"></div>
                                <span className="font-label text-[10px] text-on-surface-variant uppercase tracking-widest">Signal Anomalies</span>
                            </div>
                            <div className="space-y-1">
                                <div className="w-32 h-0.5 bg-surface-container-highest rounded-full overflow-hidden">
                                    <div className="w-full h-full bg-error/40"></div>
                                </div>
                                <div className="w-24 h-0.5 bg-surface-container-highest rounded-full overflow-hidden">
                                    <div className="w-3/4 h-full bg-error/20"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </main>

            {/* Footer */}
            <footer className="w-full bg-[#000000] border-t border-[#484848]/15 shrink-0">
                <div className="w-full max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center px-10 py-8">
                    <div className="text-lg font-bold text-[#1f1f1f] mb-4 md:mb-0"><span style={{color: "rgb(68, 68, 68)", fontFamily: "Inter, sans-serif", fontSize: "14px", letterSpacing: "1.4px", textTransform: "uppercase"}}>TrUSnap</span></div>
                    <p className="font-label text-sm tracking-tight text-[#ababab] text-center md:text-left mb-6 md:mb-0">
                        © 2026 TruSnap. Forensic Grade Image Analysis.
                    </p>
                    <div className="flex space-x-8">
                        <Link className="font-label text-sm tracking-tight text-[#484848] hover:text-[#81ecff] transition-all" to="#">Privacy Protocol</Link>
                        <Link className="font-label text-sm tracking-tight text-[#484848] hover:text-[#81ecff] transition-all" to="#">Terms of Service</Link>
                        <Link className="font-label text-sm tracking-tight text-[#484848] hover:text-[#81ecff] transition-all" to="#">API Access</Link>
                    </div>
                </div>
            </footer>
        </div>
    );
}

export default AnalyzingScreen;

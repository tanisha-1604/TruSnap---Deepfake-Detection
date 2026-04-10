import { useLocation, useNavigate, Link, Navigate } from 'react-router-dom';

function AnalysisReport() {
    const location = useLocation();
    const navigate = useNavigate();
    
    // Safety fallback
    const data = location.state?.data;
    if (!data) return <Navigate to="/upload" />;

    const isReal = data.prediction === 'Real';
    const themeBgGradientClass = isReal ? "from-[#00ffff]/20" : "from-[#ff9900]/20";
    const themeBlurClass = isReal ? "bg-[#00ffff]/10" : "bg-[#ff9900]/10";
    const themeShadowClass = isReal 
        ? "drop-shadow-[0_0_15px_rgba(0,255,255,0.4)]" 
        : "drop-shadow-[0_0_15px_rgba(255,153,0,0.4)]";
    const themeIconClass = isReal ? "text-[#00ffff]/80" : "text-[#ff9900]/80";

    return (
        <div className="bg-surface-container-lowest selection:bg-primary/30 selection:text-white overflow-x-hidden min-h-screen flex flex-col">
            {/* TopNavBar */}
            <header className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-10 py-4 bg-[#0e0e0e]/60 backdrop-blur-xl border-b border-white/5">
                <div className="text-2xl font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-[#94aaff] to-[#cb7bff] font-headline">TruSnap</div>
                <nav className="hidden md:flex gap-10 items-center">
                    <Link className="font-label text-xs uppercase tracking-[0.2em] text-[#ababab] hover:text-[#81ecff] transition-colors duration-400" to="/upload">Dashboard</Link>
                    <Link className="font-label text-xs uppercase tracking-[0.2em] text-[#94aaff] border-b border-[#94aaff] pb-1 transition-colors duration-400" to="/history">History</Link>
                    <Link className="font-label text-xs uppercase tracking-[0.2em] text-[#ababab] hover:text-[#81ecff] transition-colors duration-400" to="/methodology">Methodology</Link>
                </nav>
                <div className="flex items-center gap-6">
                    <button className="bg-white/5 hover:bg-white/10 p-2 rounded-full transition-all">
                        <span className="material-symbols-outlined text-[#ababab] block">notifications</span>
                    </button>
                    <button 
                        onClick={() => navigate('/upload')}
                        className="bg-gradient-to-r from-primary to-secondary px-6 py-2 rounded-lg text-on-primary text-sm font-bold tracking-tight hover:brightness-110 transition-all">
                        Scan Now
                    </button>
                </div>
            </header>

            <main className="pt-28 pb-20 px-6 md:px-10 max-w-[1600px] mx-auto flex-grow w-full">
                <div className="flex flex-col lg:flex-row gap-8">
                    {/* Left Column: Results & Metrics */}
                    <div className="flex-1 space-y-8">
                        {/* Top Status Section */}
                        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                            {/* Prediction Card */}
                            <div className={`md:col-span-8 p-0.5 rounded-xl bg-gradient-to-br ${themeBgGradientClass} to-transparent transition-all duration-700`}>
                                <div className="glass-panel h-full rounded-lg p-8 relative overflow-hidden group">
                                    <div className={`absolute -right-10 -top-10 w-40 h-40 rounded-full blur-3xl ${themeBlurClass} transition-all duration-700`}></div>
                                    <p className="font-label text-xs uppercase tracking-widest text-on-surface-variant mb-2 opacity-60">Final Prediction</p>
                                    <h2 className={`font-headline text-5xl md:text-6xl font-extrabold ${data.prediction === 'Real' ? 'text-tertiary' : 'text-error'} ${themeShadowClass} transition-all duration-700`}>
                                        {data.prediction}
                                    </h2>
                                    <div className={`mt-4 flex items-center gap-2 ${themeIconClass}`}>
                                        <span className="material-symbols-outlined text-sm">{isReal ? 'verified' : 'warning'}</span>
                                        <span className="text-sm font-medium">
                                            {isReal ? "Authentic optical sensor capture confirmed" : "Synthetic artifacts detected in deep spatial frequency layers"}
                                        </span>
                                    </div>
                                </div>
                            </div>
                            
                            {/* Confidence Card */}
                            <div className="md:col-span-4 p-0.5 rounded-xl bg-gradient-to-br from-primary/20 to-transparent">
                                <div className="glass-panel h-full rounded-lg p-8 flex flex-col justify-between items-center text-center">
                                    <p className="font-label text-xs uppercase tracking-widest text-on-surface-variant opacity-60">Confidence Score</p>
                                    <div>
                                        <span className="font-headline text-7xl font-bold text-primary">{data.confidence}<span className="text-3xl">%</span></span>
                                    </div>
                                    <div className="w-full bg-surface-container-high h-1 rounded-full overflow-hidden mt-4">
                                        <div className="bg-primary h-full shadow-[0_0_10px_#94aaff] transition-all duration-1000" style={{ width: `${data.confidence}%` }}></div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Bento Grid Metrics */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {/* Frequency Score */}
                            <div className="glass-panel rounded-xl p-6 bg-surface-container-low/50">
                                <div className="flex justify-between items-start mb-6">
                                    <div className="bg-surface-container-high/50 p-2 rounded-lg">
                                        <span className="material-symbols-outlined text-tertiary">analytics</span>
                                    </div>
                                </div>
                                <h3 className="font-headline text-lg text-on-surface mb-1">Frequency Score</h3>
                                <p className="text-3xl font-bold text-white mb-2">{data.freq_score}</p>
                                <p className="text-xs text-on-surface-variant leading-relaxed">
                                    {isReal ? "Spectral noise distribution aligns with natural imaging bounds." : "Spectral noise patterns exceed natural imaging thresholds in the Fourier domain."}
                                </p>
                            </div>
                            
                            {/* Artifact Strength */}
                            <div className="glass-panel rounded-xl p-6 bg-surface-container-low/50">
                                <div className="flex justify-between items-start mb-6">
                                    <div className="bg-surface-container-high/50 p-2 rounded-lg">
                                        <span className="material-symbols-outlined text-secondary">grid_view</span>
                                    </div>
                                </div>
                                <h3 className="font-headline text-lg text-on-surface mb-1">Artifact Strength</h3>
                                <p className="text-3xl font-bold text-white mb-2">{data.artifact_strength}</p>
                                <p className="text-xs text-on-surface-variant leading-relaxed">
                                    {isReal ? "No adversarial manipulation sequences detected at pixel-level." : "Visible pixel-level inconsistency found in edge transitions and textures."}
                                </p>
                            </div>
                            
                            {/* Spatial Consistency */}
                            <div className="glass-panel rounded-xl p-6 bg-surface-container-low/50">
                                <div className="flex justify-between items-start mb-6">
                                    <div className="bg-surface-container-high/50 p-2 rounded-lg">
                                        <span className="material-symbols-outlined text-primary">biotech</span>
                                    </div>
                                </div>
                                <h3 className="font-headline text-lg text-on-surface mb-1">Pixel Continuity</h3>
                                <p className="text-3xl font-bold text-white mb-2">{isReal ? "Stable" : "Critical"}</p>
                                <p className="text-xs text-on-surface-variant leading-relaxed">
                                    {isReal ? "Sensor footprint is spatially congruent." : "Automated GAN-fingerprint detected within the primary subject luminosity."}
                                </p>
                            </div>
                        </div>

                        {/* Analysis Summary */}
                        <div className={`glass-panel rounded-xl p-8 bg-surface-container-low/30 border-l-2 ${isReal ? 'border-[#00ffff]' : 'border-[#ff9900]'}`}>
                            <h3 className="font-headline text-lg text-white mb-4 flex items-center gap-2">
                                <span className={`material-symbols-outlined ${isReal ? 'text-tertiary' : 'text-error'}`}>description</span>
                                Analysis Summary
                            </h3>
                            <div className="space-y-4 text-on-surface-variant text-sm leading-relaxed max-w-3xl whitespace-pre-line">
                                {data.analysis_summary}
                            </div>
                        </div>

                        {/* Actions */}
                        <div className="flex gap-4">
                            <button 
                                onClick={() => navigate('/upload')}
                                className="bg-gradient-to-r from-primary to-secondary px-8 py-3 rounded-lg text-on-primary font-bold tracking-tight flex items-center gap-2 hover:brightness-110 transition-all shadow-[0_0_20px_rgba(148,170,255,0.1)]">
                                <span className="material-symbols-outlined text-sm">refresh</span>
                                New Analysis
                            </button>
                            <button 
                                onClick={() => window.print()}
                                className="bg-surface-container-high/50 px-8 py-3 rounded-lg text-on-surface text-sm font-semibold flex items-center gap-2 hover:bg-surface-bright transition-all border border-outline-variant/20">
                                <span className="material-symbols-outlined text-sm">download</span>
                                Export Report
                            </button>
                        </div>
                    </div>

                    {/* Right Column: Visualizer */}
                    <div className="lg:w-[450px] space-y-6">
                        <div className="glass-panel rounded-xl overflow-hidden relative group">
                            <div className="absolute top-4 left-4 z-10 bg-black/60 backdrop-blur-md px-3 py-1 rounded-md border border-white/10">
                                <p className="font-label text-[10px] uppercase tracking-[0.2em] text-tertiary flex items-center gap-1">
                                    <span className="w-1.5 h-1.5 rounded-full bg-tertiary animate-pulse"></span>
                                    Latent Space Scan
                                </p>
                            </div>
                            <div className="aspect-[4/5] relative bg-[#0a0a0a] overflow-hidden flex items-center justify-center">
                                {/* Forensic Visualization */}
                                <div className="absolute inset-0 grid-pattern opacity-40"></div>
                                <div className="absolute inset-0 noise-bg"></div>
                                {/* Circular Waveforms / Latent Space Pattern */}
                                <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
                                    <div className="absolute w-[120%] h-[120%] border-[1px] border-primary/10 rounded-full animate-[spin_60s_linear_infinite]"></div>
                                    <div className="absolute w-[100%] h-[100%] border-[1px] border-secondary/10 rounded-full animate-[spin_45s_linear_infinite_reverse]"></div>
                                    <div className="absolute w-[80%] h-[80%] border-[1px] border-tertiary/10 rounded-full animate-[spin_30s_linear_infinite]"></div>
                                    {/* Abstract Core */}
                                    <div className="relative z-0">
                                        <svg className="w-64 h-64 opacity-80 filter blur-[1px]" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
                                            <path className="animate-[pulse_8s_ease-in-out_infinite]" d="M44.7,-76.4C58.3,-69.2,70.1,-58.5,77.4,-45.5C84.7,-32.5,87.6,-17.3,86.3,-2.3C85.1,12.7,79.7,27.5,71.4,40.3C63.1,53.2,51.9,64.1,38.5,71.1C25.1,78.2,9.6,81.3,-5.7,81.1C-21,80.9,-36.1,77.3,-49.4,69.5C-62.7,61.7,-74.3,49.8,-80.4,35.6C-86.5,21.5,-87.2,5.1,-84.1,-10.1C-81,-25.3,-74.2,-39.3,-63.9,-49.4C-53.6,-59.5,-39.9,-65.8,-26.6,-73.2C-13.3,-80.6,-0.4,-89.1,12.6,-88.9C25.7,-88.6,31.1,-83.6,44.7,-76.4Z" fill="#94aaff" fillOpacity="0.15" transform="translate(100 100)"></path>
                                            <path className="animate-[pulse_12s_ease-in-out_infinite_reverse]" d="M38.1,-63.4C50.4,-57.1,62.1,-48.9,69.6,-38C77.1,-27.1,80.4,-13.6,80.2,-0.1C80,13.3,76.4,26.7,69.5,38.6C62.6,50.4,52.4,60.8,40,67C27.6,73.1,13.8,75,0.2,74.7C-13.4,74.3,-26.8,71.7,-39.1,65.6C-51.4,59.5,-62.6,49.9,-70,38.2C-77.4,26.5,-81,12.8,-80.5,-0.3C-80,-13.3,-75.4,-25.8,-67.7,-36.8C-60,-47.8,-49.1,-57.4,-37.1,-63.9C-25,-70.5,-12.5,-73.9,0.1,-74.1C12.7,-74.3,25.7,-69.7,38.1,-63.4Z" fill="#cb7bff" fillOpacity="0.1" transform="translate(100 100)"></path>
                                        </svg>
                                    </div>
                                    {/* Numerical Overlays */}
                                    <div className="absolute inset-0 flex flex-col justify-around px-8 opacity-20 pointer-events-none font-mono text-[8px] text-primary">
                                        <div className="flex justify-between"><span>0.8422</span><span>0.1102</span><span>0.9928</span></div>
                                        <div className="flex justify-between pl-10"><span>0.2231</span><span>0.5543</span><span>0.1287</span></div>
                                        <div className="flex justify-between pr-8"><span>0.0034</span><span>0.7712</span><span>0.3341</span></div>
                                        <div className="flex justify-between"><span>0.1982</span><span>0.9090</span><span>0.4421</span></div>
                                    </div>
                                </div>
                                <div className="scan-line"></div>
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                                {/* Analysis Hotspots */}
                                <div className={`absolute top-1/3 left-1/4 w-10 h-10 border ${isReal ? 'border-[#00ffff]/30' : 'border-error/30'} rounded-full animate-ping pointer-events-none`}></div>
                                <div className={`absolute bottom-1/4 right-1/3 w-6 h-6 border bg-primary/10 rounded-full animate-ping pointer-events-none`} style={{animationDelay: "1.5s"}}></div>
                            </div>
                            
                            <div className="p-6 bg-surface-container-high/40">
                                <div className="flex justify-between items-center mb-4">
                                    <span className="text-[10px] font-label text-on-surface-variant uppercase tracking-widest opacity-60">Metadata Hash</span>
                                    <span className="text-[10px] font-mono text-tertiary">0x8F2A...DE12</span>
                                </div>
                                <div className="space-y-3">
                                    <div className="flex justify-between text-xs">
                                        <span className="text-on-surface-variant opacity-60">Resolution:</span>
                                        <span className="text-on-surface">3840 x 2160 px</span>
                                    </div>
                                    <div className="flex justify-between text-xs">
                                        <span className="text-on-surface-variant opacity-60">Process Time:</span>
                                        <span className="text-on-surface">1.2s</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        
                        <div className="glass-panel rounded-xl p-6 bg-surface-container-low/50">
                            <p className="font-label text-xs uppercase tracking-widest text-on-surface-variant mb-4 opacity-60">Detection Map</p>
                            <div className="flex gap-2 items-end h-20 mb-4">
                                <div className="flex-1 bg-surface-container-high/50 rounded-t-sm relative">
                                    <div className="absolute bottom-0 w-full bg-primary/40 h-[40%] rounded-t-sm"></div>
                                </div>
                                <div className="flex-1 bg-surface-container-high/50 rounded-t-sm relative">
                                    <div className="absolute bottom-0 w-full bg-primary/60 h-[75%] rounded-t-sm"></div>
                                </div>
                                <div className="flex-1 bg-surface-container-high/50 rounded-t-sm relative">
                                    <div className={`absolute bottom-0 w-full ${isReal ? 'bg-[#00ffff]' : 'bg-error shadow-[0_0_10px_#ff6e84]'} h-[95%] rounded-t-sm`}></div>
                                </div>
                                <div className="flex-1 bg-surface-container-high/50 rounded-t-sm relative">
                                    <div className="absolute bottom-0 w-full bg-primary/50 h-[55%] rounded-t-sm"></div>
                                </div>
                                <div className="flex-1 bg-surface-container-high/50 rounded-t-sm relative">
                                    <div className="absolute bottom-0 w-full bg-primary/30 h-[25%] rounded-t-sm"></div>
                                </div>
                            </div>
                            <div className="flex justify-between text-[8px] text-on-surface-variant font-label tracking-tighter opacity-60">
                                <span>SPATIAL</span>
                                <span>FREQ</span>
                                <span>LATENT</span>
                                <span>NOISE</span>
                                <span>EXIF</span>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            {/* Footer */}
            <footer className="w-full bg-[#000000] py-12 mt-auto border-t border-white/5">
                <div className="w-full max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center px-10">
                    <div className="text-sm font-bold text-[#444] mb-4 md:mb-0 uppercase tracking-widest">TrUSnap</div>
                    <p className="text-[#666] font-label text-[10px] uppercase tracking-widest text-center md:text-left mb-6 md:mb-0"><span style={{color: "rgb(171, 171, 171)", fontSize: "14px", letterSpacing: "-0.35px", textTransform: "none"}}>© 2026 TruSnap. Forensic Grade Image Analysis.</span></p>
                    <div className="flex gap-8">
                        <Link className="text-[#666] font-label text-[10px] uppercase tracking-widest hover:text-[#81ecff] transition-all" to="#">Privacy</Link>
                        <Link className="text-[#666] font-label text-[10px] uppercase tracking-widest hover:text-[#81ecff] transition-all" to="#">Terms</Link>
                        <Link className="text-[#666] font-label text-[10px] uppercase tracking-widest hover:text-[#81ecff] transition-all" to="#">API</Link>
                    </div>
                </div>
            </footer>
        </div>
    );
}

export default AnalysisReport;

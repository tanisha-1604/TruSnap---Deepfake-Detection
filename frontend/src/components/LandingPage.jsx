import { useNavigate, Link } from 'react-router-dom';

function LandingPage() {
    const navigate = useNavigate();

    return (
        <div className="bg-surface-container-lowest selection:bg-primary-dim selection:text-white pb-16">
            {/* TopNavBar */}
            <nav className="fixed top-0 w-full z-50 bg-[#000000]/40 backdrop-blur-[20px] shadow-[0_20px_40px_rgba(51,103,255,0.08)]">
                <div className="flex justify-between items-center px-10 py-5 w-full max-w-[1920px] mx-auto">
                    <div className="flex items-center gap-8">
                        <span className="text-2xl font-bold tracking-tighter uppercase font-headline font-sans"><span className="text-[#94aaff]">Tru</span><span className="text-[#cb7bff]">snap</span></span>
                        <div className="hidden md:flex gap-6 items-center">
                            <Link className="font-['Space_Grotesk'] tracking-tight text-sm font-medium transition-all duration-300 text-blue-400 font-bold border-b-2 border-blue-500 pb-1" to="/upload">Dashboard</Link>
                            <Link className="font-['Space_Grotesk'] tracking-tight text-sm font-medium text-neutral-400 hover:text-blue-200 hover:scale-[1.02] transition-all duration-300" to="/history">History</Link>
                            <Link className="font-['Space_Grotesk'] tracking-tight text-sm font-medium text-neutral-400 hover:text-blue-200 hover:scale-[1.02] transition-all duration-300" to="/methodology">Methodology</Link>
                            <Link className="font-['Space_Grotesk'] tracking-tight text-sm font-medium text-neutral-400 hover:text-blue-200 hover:scale-[1.02] transition-all duration-300" to="/support">Support</Link>
                        </div>
                    </div>
                    <div className="flex items-center gap-6">
                        <div className="hidden sm:flex gap-4">
                            <span className="material-symbols-outlined text-on-surface-variant cursor-pointer hover:text-white transition-colors" data-icon="notifications">notifications</span>
                            <span className="material-symbols-outlined text-on-surface-variant cursor-pointer hover:text-white transition-colors" data-icon="account_circle">account_circle</span>
                        </div>
                        <button 
                            onClick={() => navigate('/upload')}
                            className="bg-gradient-to-r from-primary to-secondary text-on-primary px-6 py-2 font-headline font-bold text-sm tracking-wide rounded-lg hover:scale-[1.05] active:scale-95 transition-all shadow-[0_0_20px_rgba(148,170,255,0.3)]">
                            Scan Now
                        </button>
                    </div>
                </div>
            </nav>
            <main className="relative pt-32 overflow-hidden">
                {/* Hero Section */}
                <section className="relative min-h-[921px] flex flex-col items-center justify-center px-6 text-center">
                    <div className="absolute inset-0 hero-gradient -z-10"></div>
                    {/* Neural Background Decoration */}
                    <div className="absolute inset-0 pointer-events-none -z-20 opacity-30">
                        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-dim/20 blur-[120px] rounded-full"></div>
                        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary-dim/10 blur-[120px] rounded-full"></div>
                    </div>
                    <div className="max-w-4xl mx-auto space-y-8">
                        <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full border border-outline-variant bg-surface-container-low mb-6">
                            <span className="w-2 h-2 rounded-full bg-tertiary animate-pulse"></span>
                            <span className="text-[10px] font-label font-bold uppercase tracking-widest text-on-surface-variant">System Status: Active Monitoring</span>
                        </div>
                        <h1 className="text-6xl md:text-8xl font-headline font-bold tracking-tighter leading-none text-white">
                            <span className="block">TruSnap</span>
                            <span className="bg-gradient-to-r from-primary via-tertiary to-secondary bg-clip-text text-transparent italic">Synthetic Intelligence</span>
                        </h1>
                        <p className="max-w-2xl mx-auto text-xl text-on-surface-variant font-body leading-relaxed">
                            Detect AI-generated and manipulated images instantly. Our forensic engine identifies synthetic artifacts invisible to the human eye.
                        </p>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-10">
                            <button 
                                onClick={() => navigate('/upload')}
                                className="px-10 py-5 bg-gradient-to-r from-primary to-secondary text-on-primary font-headline font-extrabold text-lg uppercase tracking-wider rounded-xl shadow-[0_0_30px_rgba(148,170,255,0.4)] hover:scale-[1.02] transition-all">
                                Get Started
                            </button>
                            <button className="px-10 py-5 glass-panel border border-outline-variant/30 text-white font-headline font-bold text-lg rounded-xl hover:bg-surface-variant/40 transition-all">
                                View Documentation
                            </button>
                        </div>
                    </div>
                </section>
                {/* Value Propositions - Bento Grid */}
                <section className="py-32 px-10 max-w-[1400px] mx-auto">
                    <div className="text-center mb-20 space-y-4">
                        <h2 className="text-4xl font-headline font-bold text-white">Advanced Detection Capabilities</h2>
                        <p className="text-on-surface-variant max-w-xl mx-auto uppercase text-xs tracking-[0.2em] font-label">The Digital Truth Machine</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 h-auto md:h-[600px]">
                        {/* Forensic Precision */}
                        <div className="md:col-span-8 bg-surface-container-low rounded-xl p-10 flex flex-col justify-between group hover:bg-surface-container transition-all border border-transparent hover:border-outline-variant/10">
                            <div className="max-w-md">
                                <span className="material-symbols-outlined text-4xl text-primary mb-6" data-icon="biotech">biotech</span>
                                <h3 className="text-3xl font-headline font-bold text-white mb-4">Forensic Precision</h3>
                                <p className="text-on-surface-variant leading-relaxed">Our proprietary neural signature analysis detects manipulated pixel clusters and lighting inconsistencies with 99.9% accuracy.</p>
                            </div>
                            <div className="mt-10 overflow-hidden rounded-lg">
                                <img alt="Digital forensic scan" className="w-full h-48 object-cover grayscale opacity-50 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700" data-alt="Microscopic digital grid structure with luminescent highlight points showing data forensic examination and technical precision" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD2H9NSAYem3M2TVEoNLNxqc7_LunvI66ZxhWQja13J3QYK0mdSJm0Nj_pUbBvPhS7ezfQxF9CTak9RmHVhcrDD6fs_Tx4KxZy5KwKPLGwYI9K8rzg5wmq6rO_KYWGBZiGcs6qbCjRbF4FmO919BOtWgQDK1wyL6Ynh_4t57TOn3iRnS5HiZKMWhhXSyow7dj3IUSSKdj64x24SoTrdCwYv6kDjoBGmWUQ_EyUpIQqv0dk2Z0HwmOBBN3fhVMoZKiwPAx7Bx2_Tgdk"/>
                            </div>
                        </div>
                        {/* Real-time Analysis */}
                        <div className="md:col-span-4 bg-surface-container-high rounded-xl p-10 flex flex-col items-center text-center justify-center relative overflow-hidden group">
                            <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                            <span className="material-symbols-outlined text-5xl text-tertiary mb-6" data-icon="speed">speed</span>
                            <h3 className="text-2xl font-headline font-bold text-white mb-4">Real-time Analysis</h3>
                            <p className="text-on-surface-variant text-sm">Instant processing for high-volume streams. Upload, scan, and certify within milliseconds.</p>
                        </div>
                        {/* Deepfake Prevention */}
                        <div className="md:col-span-4 bg-surface-container-high rounded-xl p-10 flex flex-col items-center text-center justify-center relative overflow-hidden group">
                            <div className="absolute inset-0 bg-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                            <span className="material-symbols-outlined text-5xl text-secondary mb-6" data-icon="shield_person">shield_person</span>
                            <h3 className="text-2xl font-headline font-bold text-white mb-4">Deepfake Prevention</h3>
                            <p className="text-on-surface-variant text-sm">Automated shields for public figures and corporate assets against malicious synthetic manipulation.</p>
                        </div>
                        {/* Enterprise Security */}
                        <div className="md:col-span-8 bg-surface-container rounded-xl p-10 flex flex-row items-center gap-10 hover:bg-surface-bright transition-all cursor-pointer">
                            <div className="flex-1">
                                <h3 className="text-2xl font-headline font-bold text-white mb-2">Enterprise Shield API</h3>
                                <p className="text-on-surface-variant text-sm">Integrate our detection engine directly into your platform's content moderation pipeline with our high-throughput API.</p>
                            </div>
                            <div className="hidden sm:block">
                                <span className="material-symbols-outlined text-6xl text-on-surface-variant/20" data-icon="settings_input_component">settings_input_component</span>
                            </div>
                        </div>
                    </div>
                </section>
                {/* CTA Section */}
                <section className="py-32 relative">
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent"></div>
                    <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
                        <h2 className="text-5xl md:text-6xl font-headline font-bold text-white mb-8">Secure Your Reality</h2>
                        <p className="text-xl text-on-surface-variant mb-12">Join the front line of the synthetic forensic revolution. Start your first scan today.</p>
                        <div className="flex justify-center">
                            <button 
                                onClick={() => navigate('/upload')}
                                className="group flex items-center gap-4 bg-white text-black px-12 py-6 font-headline font-black text-xl uppercase tracking-tighter hover:bg-primary transition-all">
                                Launch Scanner
                                <span className="material-symbols-outlined group-hover:translate-x-2 transition-transform" data-icon="arrow_forward">arrow_forward</span>
                            </button>
                        </div>
                    </div>
                </section>
            </main>
            {/* Footer */}
            <footer className="w-full py-16 px-10 bg-[#0e0e0e] border-t border-neutral-900">
                <div className="flex flex-col md:flex-row justify-between items-center w-full gap-8 border-t border-white/5 pt-16">
                    <div className="space-y-4">
                        <span className="text-lg font-black text-white font-headline"><span style={{color: "rgb(68, 68, 68)", fontFamily: "Inter, sans-serif", fontSize: "14px", letterSpacing: "1.4px", textTransform: "uppercase", backgroundColor: "rgb(0, 0, 0)"}}>TrUSnap</span></span>
                        <p className="font-['Inter'] text-[10px] uppercase tracking-[0.1em] text-neutral-500 max-w-xs">
                            © 2026 TruSnap. Synthetic Intelligence Forensic Unit.
                        </p>
                    </div>
                    <div className="flex flex-wrap justify-center gap-8">
                        <a className="font-['Inter'] text-[10px] uppercase tracking-[0.1em] text-neutral-600 hover:text-purple-300 transition-colors duration-300" href="#">Privacy Policy</a>
                        <a className="font-['Inter'] text-[10px] uppercase tracking-[0.1em] text-neutral-600 hover:text-purple-300 transition-colors duration-300" href="#">Terms of Service</a>
                        <a className="font-['Inter'] text-[10px] uppercase tracking-[0.1em] text-neutral-600 hover:text-purple-300 transition-colors duration-300" href="#">Compliance</a>
                        <a className="font-['Inter'] text-[10px] uppercase tracking-[0.1em] text-neutral-600 hover:text-purple-300 transition-colors duration-300" href="#">API Documentation</a>
                    </div>
                    <div className="flex gap-4">
                        <div className="w-8 h-8 rounded-full bg-surface-container-high flex items-center justify-center hover:bg-primary/20 transition-all cursor-pointer">
                            <span className="material-symbols-outlined text-sm text-on-surface-variant" data-icon="share">share</span>
                        </div>
                        <div className="w-8 h-8 rounded-full bg-surface-container-high flex items-center justify-center hover:bg-primary/20 transition-all cursor-pointer">
                            <span className="material-symbols-outlined text-sm text-on-surface-variant" data-icon="terminal">terminal</span>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
}

export default LandingPage;

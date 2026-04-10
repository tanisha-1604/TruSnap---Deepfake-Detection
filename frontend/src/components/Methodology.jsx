import { useNavigate, Link } from 'react-router-dom';

function Methodology() {
    const navigate = useNavigate();

    return (
        <div className="bg-surface-container-lowest text-on-surface font-body selection:bg-primary-dim selection:text-white pb-16">
            {/* Top Navigation Bar */}
            <nav className="fixed top-0 w-full z-50 bg-[#000000]/40 backdrop-blur-[20px] shadow-[0_20px_40px_rgba(51,103,255,0.08)]">
                <div className="flex justify-between items-center px-10 py-5 w-full max-w-[1920px] mx-auto">
                    <div className="flex items-center gap-8">
                        <span className="text-2xl font-bold tracking-tighter uppercase font-headline font-sans"><span className="text-[#94aaff]">Tru</span><span className="text-[#cb7bff]">snap</span></span>
                        <div className="hidden md:flex gap-6 items-center">
                            <Link className="font-['Space_Grotesk'] tracking-tight text-sm font-medium text-neutral-400 hover:text-blue-200 hover:scale-[1.02] transition-all duration-300" to="/upload">Dashboard</Link>
                            <Link className="font-['Space_Grotesk'] tracking-tight text-sm font-medium text-neutral-400 hover:text-blue-200 hover:scale-[1.02] transition-all duration-300" to="/history">History</Link>
                            <Link className="font-['Space_Grotesk'] tracking-tight text-sm font-medium transition-all duration-300 text-blue-400 font-bold border-b-2 border-blue-500 pb-1" to="/methodology">Methodology</Link>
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

            <main className="pt-32">
                {/* Hero Section */}
                <section className="px-10 max-w-[1920px] mx-auto mb-32">
                    <div className="flex flex-col md:flex-row gap-16 items-center">
                        <div className="flex-1 space-y-6">
                            <div className="inline-block px-3 py-1 bg-primary-dim/20 rounded-lg">
                                <span className="text-primary text-[10px] uppercase tracking-[0.2em] font-bold">Research Portfolio v2.4</span>
                            </div>
                            <h1 className="text-5xl md:text-7xl font-headline font-bold tracking-tighter leading-tight">
                                Unmasking the <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent italic">Synthetic Void</span>
                            </h1>
                            <p className="text-on-surface-variant text-lg max-w-xl leading-relaxed">
                                In an era where visual reality is programmable, DeepTrace AI serves as the forensic layer of truth. Our system dissects the mathematical signatures of artificial generation.
                            </p>
                        </div>
                        <div className="flex-1 w-full aspect-square relative rounded-xl overflow-hidden border border-outline-variant/10">
                            <img className="w-full h-full object-cover opacity-60" data-alt="abstract close-up of digital eye with glowing data streams and neural network nodes overlay on deep black background" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC9pulzLfMcIRVrS3ewl0Ze3fYllzU3q4p9SGLub3e7gOFKPzPEBSVtIWh9VtS4mZB_008SmubCAZrMvHPfRqDXWrNK9kUMJrQrgJEIKwPlKpHZQg48xY5sVlalotV6ppmlTVmL4rvnYkM_QN27ORQXaLIg1QScsxTnf09fSo8AZ5-0Brkxv03x9VUpbteXA-tzrpk3zHTCFlNGXF1e7UIdHzi7zhR0_i8XV9HCs_lKKix7-V5nPIklk7GMnb7FgtSOXi5TAvKWdok" />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#0e0e0e] to-transparent"></div>
                            <div className="absolute bottom-8 left-8 right-8 p-6 glass-panel bg-surface-container-low/40 backdrop-blur-xl rounded-lg border border-white/5">
                                <div className="flex items-center gap-4 mb-4">
                                    <span className="material-symbols-outlined text-tertiary">verified_user</span>
                                    <span className="font-headline font-bold text-sm tracking-widest uppercase text-white">System Integrity Status: Active</span>
                                </div>
                                <div className="grid grid-cols-3 gap-4 text-[10px] font-label tracking-widest text-on-surface-variant uppercase">
                                    <div>
                                        <p className="text-white font-bold mb-1">0.003ms</p>
                                        <p>Latency</p>
                                    </div>
                                    <div>
                                        <p className="text-white font-bold mb-1">99.98%</p>
                                        <p>Precision</p>
                                    </div>
                                    <div>
                                        <p className="text-white font-bold mb-1">PETA-SCALE</p>
                                        <p>Dataset</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                {/* What is Deepfake? */}
                <section className="bg-surface-dim py-32">
                    <div className="px-10 max-w-[1920px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-24 items-start">
                        <div className="sticky top-40">
                            <span className="text-secondary font-label text-xs tracking-[0.3em] uppercase block mb-4">Foundation</span>
                            <h2 className="text-4xl font-headline font-bold tracking-tight mb-8">What is Deepfake?</h2>
                            <p className="text-on-surface-variant leading-loose mb-6">
                                Deepfakes are synthetic media in which a person in an existing image or video is replaced with someone else's likeness using artificial neural networks. While technology enables creativity, it simultaneously creates a frontier for sophisticated misinformation.
                            </p>
                            <ul className="space-y-4">
                                <li className="flex items-start gap-3">
                                    <span className="material-symbols-outlined text-primary text-sm mt-1">check_circle</span>
                                    <span className="text-sm text-on-surface/80">Generative Adversarial Networks (GANs)</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <span className="material-symbols-outlined text-primary text-sm mt-1">check_circle</span>
                                    <span className="text-sm text-on-surface/80">Diffusion-based Synthesis models</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <span className="material-symbols-outlined text-primary text-sm mt-1">check_circle</span>
                                    <span className="text-sm text-on-surface/80">Automated Latent Space manipulation</span>
                                </li>
                            </ul>
                        </div>
                        <div className="grid grid-cols-1 gap-8">
                            <div className="p-8 bg-surface-container-low rounded-lg border border-outline-variant/10">
                                <span className="material-symbols-outlined text-3xl text-primary-dim mb-4">psychology</span>
                                <h3 className="text-xl font-headline font-bold mb-2 uppercase tracking-wide">Manipulation Logic</h3>
                                <p className="text-sm text-on-surface-variant leading-relaxed">Most deepfakes operate by mapping high-dimensional facial landmarks from a source onto a target. This process, while visually convincing to the human eye, leaves behind a microscopic "digital fingerprint" that our models are trained to exploit.</p>
                            </div>
                            <div className="p-8 bg-surface-container-low rounded-lg border border-outline-variant/10">
                                <span className="material-symbols-outlined text-3xl text-secondary-dim mb-4">settings_input_antenna</span>
                                <h3 className="text-xl font-headline font-bold mb-2 uppercase tracking-wide">Artifact Generation</h3>
                                <p className="text-sm text-on-surface-variant leading-relaxed">Errors in the rendering pipeline—such as inconsistent lighting across the mesh or frequency anomalies in the Fourier transform—become the primary signals for our forensic identification.</p>
                            </div>
                        </div>
                    </div>
                </section>
                {/* Why Detection Matters */}
                <section className="py-32 bg-surface-container-lowest">
                    <div className="px-10 max-w-[1920px] mx-auto text-center mb-20">
                        <h2 className="text-4xl font-headline font-bold tracking-tight mb-4">Why Detection Matters</h2>
                        <div className="h-1 w-24 bg-primary mx-auto mb-8"></div>
                        <p className="text-on-surface-variant max-w-2xl mx-auto">The proliferation of hyper-realistic synthetic media threatens the core of institutional trust and individual security.</p>
                    </div>
                    <div className="px-10 max-w-[1920px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="p-10 bg-surface-container-high rounded-xl relative overflow-hidden group">
                            <div className="absolute top-0 right-0 p-4 opacity-10">
                                <span className="material-symbols-outlined text-[120px]" style={{fontVariationSettings: "'FILL' 1"}}>shield</span>
                            </div>
                            <span className="material-symbols-outlined text-primary text-4xl mb-6">lock</span>
                            <h3 className="text-xl font-headline font-bold mb-4">Enterprise Security</h3>
                            <p className="text-sm text-on-surface-variant leading-relaxed">Protecting boardrooms from voice and video impersonation attacks during high-stakes financial operations and strategic decision-making.</p>
                        </div>
                        <div className="p-10 bg-surface-container-high rounded-xl relative overflow-hidden group">
                            <div className="absolute top-0 right-0 p-4 opacity-10">
                                <span className="material-symbols-outlined text-[120px]" style={{fontVariationSettings: "'FILL' 1"}}>public</span>
                            </div>
                            <span className="material-symbols-outlined text-secondary text-4xl mb-6">fact_check</span>
                            <h3 className="text-xl font-headline font-bold mb-4">Democratic Integrity</h3>
                            <p className="text-sm text-on-surface-variant leading-relaxed">Ensuring political discourse remains authentic by identifying orchestrated disinformation campaigns before they achieve viral scale.</p>
                        </div>
                        <div className="p-10 bg-surface-container-high rounded-xl relative overflow-hidden group">
                            <div className="absolute top-0 right-0 p-4 opacity-10">
                                <span className="material-symbols-outlined text-[120px]" style={{fontVariationSettings: "'FILL' 1"}}>favorite</span>
                            </div>
                            <span className="material-symbols-outlined text-tertiary text-4xl mb-6">personal_injury</span>
                            <h3 className="text-xl font-headline font-bold mb-4">Individual Rights</h3>
                            <p className="text-sm text-on-surface-variant leading-relaxed">Safeguarding reputations against non-consensual synthetic media and identity theft powered by generative AI platforms.</p>
                        </div>
                    </div>
                </section>
                {/* System Architecture */}
                <section className="py-32 bg-surface-dim">
                    <div className="px-10 max-w-[1920px] mx-auto">
                        <div className="mb-20">
                            <span className="text-tertiary font-label text-xs tracking-[0.3em] uppercase block mb-4">The Engine</span>
                            <h2 className="text-4xl font-headline font-bold tracking-tight">Our System Architecture</h2>
                        </div>
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                            {/* Spatial Model */}
                            <div className="flex flex-col md:flex-row gap-8 items-center bg-surface-container-low p-8 rounded-xl border border-white/5">
                                <div className="w-full md:w-1/2 aspect-square glass-panel bg-surface-container-high/40 rounded-lg flex items-center justify-center p-8 relative overflow-hidden">
                                    <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary-dim via-transparent to-transparent"></div>
                                    <img className="absolute inset-0 w-full h-full object-cover opacity-30" data-alt="microscopic grid pattern of green digital pixels with highlights and glowing circuit lines for technical architecture visualization" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCYT2kNqmpSNr2jGbNK3bq6o_Wsp7rfZGdkLhtwYLrB6PRy8w2YxDYP_h5ZTjnRlKoDeRJul1WTtQy3BLpR7yMlB-KhYymdUV9qy6lOzRrvQ9BPP7LDZmIGFBUb7I9CQerhycPkSpvOijyGUyr5Z_TTIhBqEcHlgMn3c3Ev4zj2yhNb9_EWKUYe7VAGtjkrfQD5Bn8cTZqb1UbUO475yxL9V6VJqPe0hO0LcZQMYgvqNSb2MxK_15mzpxnwE4qaoiVKzE-DvkI5Ho0" />
                                    <div className="relative z-10 text-center">
                                        <span className="material-symbols-outlined text-6xl text-primary block mb-4" style={{fontVariationSettings: "'FILL' 1"}}>grid_view</span>
                                        <span className="font-headline font-bold text-xs tracking-widest uppercase">Spatial Analyzer</span>
                                    </div>
                                </div>
                                <div className="md:w-1/2">
                                    <h3 className="text-2xl font-headline font-bold mb-4 text-primary">Spatial Analysis</h3>
                                    <p className="text-on-surface-variant text-sm leading-relaxed mb-4">
                                        Our Spatial Model operates at the pixel level, scanning for microscopic artifacts that human vision ignores.
                                    </p>
                                    <ul className="space-y-2 text-xs font-label uppercase tracking-wider text-on-surface-variant">
                                        <li className="flex items-center gap-2"><span className="w-1 h-1 bg-primary"></span> Pixel-Level Coherence</li>
                                        <li className="flex items-center gap-2"><span className="w-1 h-1 bg-primary"></span> Lighting Inconsistency</li>
                                        <li className="flex items-center gap-2"><span className="w-1 h-1 bg-primary"></span> Edge Gradient Blur</li>
                                        <li className="flex items-center gap-2"><span className="w-1 h-1 bg-primary"></span> Landmark Rigidity</li>
                                    </ul>
                                </div>
                            </div>
                            {/* Frequency Model */}
                            <div className="flex flex-col md:flex-row-reverse gap-8 items-center bg-surface-container-low p-8 rounded-xl border border-white/5">
                                <div className="w-full md:w-1/2 aspect-square glass-panel bg-surface-container-high/40 rounded-lg flex items-center justify-center p-8 relative overflow-hidden">
                                    <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-secondary-dim via-transparent to-transparent"></div>
                                    <img className="absolute inset-0 w-full h-full object-cover opacity-30" data-alt="abstract flowing waves of magenta and violet light representing frequency spectrum and spectral inconsistencies in a dark void" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDO_jLUcyetX3o6xEBVx-mKIuUSp0XJHed1FQY4YLfUObvp2MHwC7M14Wvo2JOYEYaukm7tlM1ZfgyNrJmyCPb-BZeXlvamP53GMA5uHPFLACn99BZkcVFRQC0X5QlbPjRlpl9x9mzs5oejZfdDF9B1jD7H4stKGPF0PdJWIk9uAm78-nvQKUFydxTz4xIIhB_RaHdnxmRbG2zFkL77gDky4xqRURgr7kxUD8aivv92HyQ8430qkzDSXLaGpBVDTK80UzARj_vQ7UQ" />
                                    <div className="relative z-10 text-center">
                                        <span className="material-symbols-outlined text-6xl text-secondary block mb-4" style={{fontVariationSettings: "'FILL' 1"}}>waves</span>
                                        <span className="font-headline font-bold text-xs tracking-widest uppercase">Spectral Analyzer</span>
                                    </div>
                                </div>
                                <div className="md:w-1/2">
                                    <h3 className="text-2xl font-headline font-bold mb-4 text-secondary">Frequency Analysis</h3>
                                    <p className="text-on-surface-variant text-sm leading-relaxed mb-4">
                                        Most generative models leave artifacts in the frequency domain. We use Fast Fourier Transforms (FFT) to detect these.
                                    </p>
                                    <ul className="space-y-2 text-xs font-label uppercase tracking-wider text-on-surface-variant">
                                        <li className="flex items-center gap-2"><span className="w-1 h-1 bg-secondary"></span> High-Frequency Noise</li>
                                        <li className="flex items-center gap-2"><span className="w-1 h-1 bg-secondary"></span> Checkerboard Artifacts</li>
                                        <li className="flex items-center gap-2"><span className="w-1 h-1 bg-secondary"></span> Spectral Decay Rate</li>
                                        <li className="flex items-center gap-2"><span className="w-1 h-1 bg-secondary"></span> Harmonic Distortion</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                {/* Technical Bento CTA */}
                <section className="px-10 max-w-[1920px] mx-auto py-32">
                    <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-2 gap-4 h-auto md:h-[600px]">
                        <div className="md:col-span-2 md:row-span-2 bg-primary-dim/10 rounded-xl p-12 flex flex-col justify-between border border-primary/20 relative overflow-hidden hover:border-primary/40 transition-colors group">
                            <div className="relative z-10">
                                <h2 className="text-5xl font-headline font-bold mb-6 text-white">Ready to secure your digital truth?</h2>
                                <p className="text-on-surface-variant text-lg mb-8 max-w-md">Our enterprise-grade detection API integrates seamlessly into your existing communication infrastructure.</p>
                                <button className="bg-primary text-on-primary font-bold py-4 px-10 rounded-lg hover:scale-105 transition-transform">Get Started Today</button>
                            </div>
                            <div className="absolute bottom-[-10%] right-[-10%] opacity-10 group-hover:opacity-20 transition-opacity duration-700">
                                <span className="material-symbols-outlined text-[400px]">biotech</span>
                            </div>
                        </div>
                        <div className="md:col-span-2 bg-surface-container-high rounded-xl p-8 flex items-center gap-8 border border-white/5 cursor-pointer hover:bg-surface-bright transition-colors">
                            <div className="w-24 h-24 bg-white/5 rounded-full flex items-center justify-center shrink-0">
                                <span className="material-symbols-outlined text-4xl text-tertiary">api</span>
                            </div>
                            <div>
                                <h4 className="text-xl font-headline font-bold mb-2 text-white">Technical Documentation</h4>
                                <p className="text-sm text-on-surface-variant">Deep dive into our SDK and integration guides for security engineers.</p>
                            </div>
                        </div>
                        <div className="md:col-span-1 bg-surface-container-high rounded-xl p-8 flex flex-col justify-center border border-white/5 cursor-pointer hover:bg-surface-bright transition-colors">
                            <span className="material-symbols-outlined text-3xl text-secondary mb-4">school</span>
                            <h4 className="text-lg font-headline font-bold text-white">Research Papers</h4>
                        </div>
                        <div className="md:col-span-1 bg-surface-container-high rounded-xl p-8 flex flex-col justify-center border border-white/5 cursor-pointer hover:bg-surface-bright transition-colors">
                            <span className="material-symbols-outlined text-3xl text-primary mb-4">support_agent</span>
                            <h4 className="text-lg font-headline font-bold text-white">Enterprise Demo</h4>
                        </div>
                    </div>
                </section>
            </main>
            {/* Footer */}
            <footer className="w-full py-16 px-10 bg-[#0e0e0e] border-t border-neutral-900 border-white/5">
                <div className="flex flex-col md:flex-row justify-between items-center w-full gap-8 max-w-[1920px] mx-auto">
                    <div className="flex flex-col gap-2">
                        <div className="text-lg font-black text-white font-headline"><span style={{color: "rgb(68, 68, 68)", fontFamily: "Inter, sans-serif", fontSize: "14px", letterSpacing: "1.4px", textTransform: "uppercase", backgroundColor: "rgb(0, 0, 0)"}}>TrUSnap</span></div>
                        <p className="font-['Inter'] text-[10px] uppercase tracking-[0.1em] text-neutral-500">© 2026 Trusnap. Synthetic Intelligence Forensic Unit.</p>
                    </div>
                    <div className="flex flex-wrap justify-center gap-8 font-['Inter'] text-[10px] uppercase tracking-[0.1em] text-neutral-600">
                        <Link className="hover:text-purple-300 transition-colors duration-300 hover:opacity-80" to="#">Privacy Policy</Link>
                        <Link className="hover:text-purple-300 transition-colors duration-300 hover:opacity-80" to="#">Terms of Service</Link>
                        <Link className="hover:text-purple-300 transition-colors duration-300 hover:opacity-80" to="#">Compliance</Link>
                        <Link className="hover:text-purple-300 transition-colors duration-300 hover:opacity-80" to="#">API Documentation</Link>
                    </div>
                    <div className="flex gap-6">
                        <span className="material-symbols-outlined text-neutral-600 hover:text-white cursor-pointer transition-colors">hub</span>
                        <span className="material-symbols-outlined text-neutral-600 hover:text-white cursor-pointer transition-colors">public</span>
                        <span className="material-symbols-outlined text-neutral-600 hover:text-white cursor-pointer transition-colors">terminal</span>
                    </div>
                </div>
            </footer>
        </div>
    );
}

export default Methodology;

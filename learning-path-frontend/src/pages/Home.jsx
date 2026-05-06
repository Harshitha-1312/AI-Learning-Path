import { Link } from 'react-router-dom';

function Home() {
    return (
        <div className="min-h-screen bg-ui-bg relative overflow-hidden font-inter">
            {/* Professional Navigation */}
            <nav className="glass-header px-6 py-4">
                <div className="container mx-auto flex justify-between items-center">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white font-black">P</div>
                        <span className="text-xl font-outfit font-black tracking-tight text-soft-dark">PathWise<span className="text-primary">.ai</span></span>
                    </div>
                    <div className="hidden md:flex items-center gap-8">
                        <a href="#features" className="text-sm font-semibold text-secondary hover:text-primary transition-colors">Features</a>
                        <Link to="/auth" className="btn-primary py-2 px-5 text-sm">Get Started</Link>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <div className="container mx-auto px-6 pt-24 pb-20 relative">
                {/* Subtle Background Glow */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-96 bg-primary/5 blur-[120px] rounded-full -z-10"></div>

                <div className="text-center max-w-4xl mx-auto animate-fade-in">
                    <div className="inline-flex items-center gap-2 px-3 py-1 mb-8 text-xs font-bold tracking-widest text-primary uppercase bg-primary/5 border border-primary/10 rounded-full animate-slide-up">
                        <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse"></span>
                        AI-Powered Personalised Learning Path Generator
                    </div>
                    <h1 className="text-5xl md:text-6xl lg:text-7xl font-outfit font-black mb-8 leading-[1.1] tracking-tight text-soft-dark animate-slide-up" style={{ animationDelay: '0.1s' }}>
                        The intelligent way to <br />
                        <span className="gradient-text-indigo">master any skill.</span>
                    </h1>
                    <p className="text-lg md:text-xl text-secondary mb-12 max-w-2xl mx-auto leading-relaxed animate-slide-up" style={{ animationDelay: '0.2s' }}>
                        PathWise crafts personalized, structured learning journeys using advanced AI. Stop wandering through resources and start reaching your goals faster.
                    </p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up" style={{ animationDelay: '0.3s' }}>
                        <Link to="/auth" className="btn-primary px-8 h-14 text-base">
                            Create Your Learning Path
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6" /></svg>
                        </Link>
                        <a href="#features" className="btn-secondary px-8 h-14 text-base">
                            View Methodology
                        </a>
                    </div>
                </div>

                {/* Proof Points */}
                <div className="mt-32 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto animate-fade-in" style={{ animationDelay: '0.5s' }}>
                    {[
                        { title: 'Personalized AI Paths', desc: 'Every person learns differently. Our AI adjusts difficulty and materials to your unique profile.' },
                        { title: 'Curated Excellence', desc: 'We scan thousands of resources to find the highest quality tutorials, books, and courses.' },
                        { title: 'Progress Tracking', desc: 'Stay motivated with visual milestones and real-time progress indicators as you learn.' }
                    ].map((item, i) => (
                        <div key={i} className="card-professional border-t-4 border-t-primary/20">
                            <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                            <p className="text-secondary leading-relaxed text-sm">{item.desc}</p>
                        </div>
                    ))}
                </div>

                {/* Features Section */}
                <div id="features" className="mt-48">
                    <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
                        <div className="max-w-xl">
                            <h2 className="text-4xl font-black mb-4">Built for <span className="text-primary italic">serious</span> learners.</h2>
                            <p className="text-secondary">A comprehensive ecosystem designed to take you from beginner to expert.</p>
                        </div>
                        <div className="h-px bg-border-color grow hidden md:block mb-4 ml-8"></div>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        <div className="card-professional group hover:border-primary/40 transition-colors">
                            <div className="w-12 h-12 bg-primary/5 rounded-xl flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg>
                            </div>
                            <h3 className="text-xl font-bold mb-4">Syllabus Generation</h3>
                            <p className="text-secondary text-sm leading-relaxed font-medium">
                                Convert any high-level goal into a week-by-week structured curriculum covering all necessary fundamentals.
                            </p>
                        </div>

                        <div className="card-professional group hover:border-primary/40 transition-colors">
                            <div className="w-12 h-12 bg-primary/5 rounded-xl flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
                            </div>
                            <h3 className="text-xl font-bold mb-4">Resource Curation</h3>
                            <p className="text-secondary text-sm leading-relaxed font-medium">
                                Manual searching is over. We provide direct links to the best documentation, videos, and articles for every topic.
                            </p>
                        </div>

                        <div className="card-professional group hover:border-primary/40 transition-colors">
                            <div className="w-12 h-12 bg-primary/5 rounded-xl flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" /></svg>
                            </div>
                            <h3 className="text-xl font-bold mb-4">AI Tutor Companion</h3>
                            <p className="text-secondary text-sm leading-relaxed font-medium">
                                Have questions about a specific phase? Our built-in AI tutor is available 24/7 to clarify concepts and help you through hurdles.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Final CTA */}
                <div className="mt-40 mb-20 bg-primary/5 rounded-[2rem] p-12 text-center border border-primary/10 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 blur-[100px] rounded-full"></div>
                    <h2 className="text-4xl font-black mb-6">Ready to design your success?</h2>
                    <p className="text-lg text-secondary mb-10 max-w-xl mx-auto font-medium">
                        Join to master new technologies and skills with PathWise, a Personalised Learning Path Generator.
                    </p>
                    <Link to="/auth" className="btn-primary px-12 h-14 text-base shadow-xl shadow-primary/20 active:scale-95 transition-all">
                        Get Started for Free
                    </Link>
                </div>
            </div>

            {/* Footer */}
            <footer className="py-12 border-t border-border-color bg-white text-center">
                <div className="container mx-auto px-6">
                    <div className="flex items-center justify-center gap-2 mb-4">
                        <div className="w-6 h-6 bg-primary rounded flex items-center justify-center text-white text-[10px] font-black">P</div>
                        <span className="text-lg font-outfit font-black tracking-tight text-soft-dark">PathWise</span>
                    </div>
                    <p className="text-slate-400 text-xs font-medium uppercase tracking-widest">
                        © 2026 PathWise AI. Designed for Personalised Learning Path Generator.
                    </p>
                </div>
            </footer>
        </div>
    );
}

export default Home;


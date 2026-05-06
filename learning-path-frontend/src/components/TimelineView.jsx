function TimelineView({ phases, currentPhase }) {
    return (
        <div className="card-professional font-inter">
            <div className="flex items-center justify-between mb-10">
                <h3 className="text-lg font-bold flex items-center gap-2">
                    <svg className="w-4 h-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002-2z" /></svg>
                    Learning Roadmap
                </h3>
            </div>

            <div className="relative flex items-center justify-between gap-4 px-2">
                {/* Connecting Line (Background) */}
                <div className="absolute top-5 left-8 right-8 h-0.5 bg-slate-100"></div>

                {phases.map((phase, idx) => {
                    const isActive = phase.phase_number === currentPhase;
                    const isCompleted = phase.phase_number < currentPhase;

                    return (
                        <div key={phase.phase_number} className="relative z-10 flex flex-col items-center flex-1 group">
                            {/* Connector Line (Completed) - Simplified logic */}
                            {idx < phases.length - 1 && isCompleted && (
                                <div className="absolute top-5 left-1/2 w-full h-0.5 bg-primary transition-all duration-700"></div>
                            )}

                            <div className={`
                                w-10 h-10 rounded-lg flex items-center justify-center font-bold text-sm transition-all duration-300
                                ${isActive
                                    ? 'bg-primary text-white scale-110 shadow-lg shadow-primary/20 ring-4 ring-primary/10'
                                    : isCompleted
                                        ? 'bg-primary/10 text-primary border border-primary/20'
                                        : 'bg-white text-secondary border border-border-color group-hover:border-primary/40'}
                            `}>
                                {isCompleted ? (
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                                ) : phase.phase_number}
                            </div>

                            <div className="mt-4 text-center">
                                <p className={`text-[10px] font-bold uppercase tracking-widest mb-1 transition-colors ${isActive ? 'text-primary' : 'text-slate-400'}`}>
                                    Week {idx * 2 + 1}
                                </p>
                                <p className={`text-xs font-bold transition-colors line-clamp-1 max-w-[100px] ${isActive ? 'text-soft-dark' : 'text-secondary font-medium'}`}>
                                    {phase.title}
                                </p>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

export default TimelineView;


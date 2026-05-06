function ProgressBar({ percentage }) {
    const roundedPercentage = Math.round(percentage);

    return (
        <div className="w-full font-inter">
            <div className="flex justify-between items-end mb-2.5">
                <span className="text-[10px] font-bold text-secondary uppercase tracking-[0.2em]">Execution Progress</span>
                <span className="text-[10px] font-black text-primary uppercase tracking-[0.2em]">{roundedPercentage}% Completed</span>
            </div>
            <div className="relative h-2 bg-slate-100 rounded-full overflow-hidden border border-slate-200/50 shadow-inner">
                {/* Clean Professional Bar */}
                <div
                    className="h-full rounded-full transition-all duration-[1.5s] cubic-bezier(0.16, 1, 0.3, 1) bg-primary relative"
                    style={{
                        width: `${percentage}%`,
                    }}
                >
                    {/* Subtle Pulse Effect */}
                    <div className="absolute inset-0 bg-white/20 animate-pulse-subtle"></div>
                </div>
            </div>
        </div>
    );
}

export default ProgressBar;


function LoadingSpinner({ message = 'Synchronizing...' }) {
    return (
        <div className="flex flex-col items-center justify-center p-12 font-inter">
            <div className="relative w-20 h-20 mb-8">
                {/* Outer Glow */}
                <div className="absolute inset-0 bg-primary/10 rounded-full blur-xl animate-pulse-subtle"></div>

                {/* Main Spinner */}
                <div className="absolute inset-0 border-[3px] border-slate-100 rounded-full"></div>
                <div className="absolute inset-0 border-[3px] border-t-primary rounded-full animate-spin"></div>

                {/* Inner Icon (Atom-like SVG) */}
                <div className="absolute inset-0 flex items-center justify-center text-primary">
                    <svg className="w-8 h-8 animate-pulse-subtle" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.673.337a4 4 0 01-4.856-.908l-1.036-1.036a4 4 0 01-.908-4.856l.337-.673a6 6 0 00.517-3.86l-.477-2.387a2 2 0 00-.547-1.022L1.243 1.243l.707-.707L22.464 21.036l-.707.707-2.329-2.329zM19.428 15.428l2.328 2.328a2 2 0 00.547 1.022l1.415 1.415-.707.707-1.415-1.415a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.673.337a4 4 0 01-4.856-.908l-1.036-1.036a4 4 0 01-.908-4.856l.337-.673a6 6 0 00.517-3.86l-.477-2.387a2 2 0 00-.547-1.022L1.243 1.243l.707-.707 1.415 1.415a2 2 0 001.022.547l2.387.477a6 6 0 003.86-.517l.673-.337a4 4 0 014.856.908l1.036 1.036a4 4 0 01.908 4.856l-.337.673a6 6 0 00-.517 3.86l.477 2.387a2 2 0 00.547 1.022l1.415 1.415-.707-.707-1.415-1.415z" />
                    </svg>
                </div>
            </div>

            <div className="text-center">
                <p className="text-sm font-bold text-soft-dark tracking-widest uppercase mb-4">
                    {message}
                </p>
                <div className="flex justify-center gap-1.5">
                    <div className="w-1 h-1 bg-primary/40 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                    <div className="w-1 h-1 bg-primary/40 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                    <div className="w-1 h-1 bg-primary/40 rounded-full animate-bounce"></div>
                </div>
            </div>
        </div>
    );
}

export default LoadingSpinner;


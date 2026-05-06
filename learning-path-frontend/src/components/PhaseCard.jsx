import { useState } from 'react';
import TopicItem from './TopicItem';

function PhaseCard({ phase, completedTopics, onToggleComplete }) {
    const [isExpanded, setIsExpanded] = useState(true);

    const totalTopics = phase.topics.length;
    const completed = phase.topics.filter((_, idx) =>
        completedTopics[`${phase.phase_number}-${idx}`]
    ).length;
    const completionPercentage = totalTopics > 0 ? (completed / totalTopics) * 100 : 0;

    return (
        <div className="card-professional !p-0 overflow-hidden font-inter border-2 border-border-color/50">
            {/* Header Area */}
            <div
                className="p-6 md:p-10 cursor-pointer flex items-start gap-8 hover:bg-slate-50/50 transition-colors"
                onClick={() => setIsExpanded(!isExpanded)}
            >
                <div className="w-14 h-14 rounded-xl bg-primary text-white flex items-center justify-center font-outfit font-black text-2xl shrink-0 shadow-lg shadow-primary/20">
                    {phase.phase_number}
                </div>

                <div className="flex-1 min-w-0">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-4">
                        <h3 className="text-2xl font-outfit font-black text-soft-dark tracking-tight">
                            {phase.title}
                        </h3>
                        <div className="flex items-center gap-2 px-3 py-1 bg-primary/5 rounded-full text-primary border border-primary/10 w-fit shrink-0">
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                            <span className="text-xs font-bold uppercase tracking-wider">{phase.duration_weeks} Weeks</span>
                        </div>
                    </div>

                    <p className="text-slate-500 font-medium leading-relaxed mb-8 text-sm max-w-2xl">
                        {phase.description}
                    </p>

                    {/* Industrial Progress Bar */}
                    <div className="flex items-center gap-6">
                        <div className="flex-1 bg-slate-100 rounded-full h-1.5 overflow-hidden">
                            <div
                                className="bg-primary h-full rounded-full transition-all duration-1000 ease-out"
                                style={{ width: `${completionPercentage}%` }}
                            />
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0">
                            <span className="text-xs font-black text-soft-dark">{completed}</span>
                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">/ {totalTopics} Modules</span>
                        </div>
                    </div>
                </div>

                <div className={`mt-2 p-2 rounded-lg bg-slate-100 text-slate-400 transition-transform duration-500 ${isExpanded ? 'rotate-180 text-primary bg-primary/5' : ''}`}>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                    </svg>
                </div>
            </div>

            {/* Expanded Topics List */}
            <div className={`transition-all duration-700 cubic-bezier(0.16, 1, 0.3, 1) ${isExpanded ? 'max-h-[3000px] opacity-100' : 'max-h-0 opacity-0'} overflow-hidden`}>
                <div className="px-6 pb-10 md:px-10 md:pb-12 bg-white flex flex-col gap-5">
                    <div className="h-px bg-slate-100 w-full mb-4"></div>
                    <div className="grid gap-4">
                        {phase.topics.map((topic, idx) => (
                            <TopicItem
                                key={idx}
                                topic={topic}
                                phaseNumber={phase.phase_number}
                                topicIndex={idx}
                                completed={completedTopics[`${phase.phase_number}-${idx}`] || false}
                                onToggleComplete={onToggleComplete}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default PhaseCard;


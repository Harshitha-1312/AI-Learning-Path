import ResourceCard from './ResourceCard';

function TopicItem({ topic, phaseNumber, topicIndex, completed, onToggleComplete }) {
    return (
        <div className={`p-5 rounded-xl border transition-all duration-300 ${completed ? 'bg-slate-50/50 border-slate-100 opacity-60' : 'bg-white border-border-color hover:border-primary/30 group/item'}`}>
            <div className="flex items-start gap-4">
                <div className="relative flex items-center shrink-0 mt-1">
                    <input
                        type="checkbox"
                        checked={completed}
                        onChange={() => onToggleComplete(phaseNumber, topicIndex, !completed)}
                        className="peer w-5 h-5 rounded border-border-color text-primary focus:ring-primary/20 cursor-pointer transition-all duration-200 checked:border-primary"
                    />
                    <div className="absolute inset-0 pointer-events-none flex items-center justify-center opacity-0 peer-checked:opacity-100 transition-opacity duration-200">
                        <svg className="w-3 h-3 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={4} d="M5 13l4 4L19 7" />
                        </svg>
                    </div>
                </div>

                <div className="flex-1 min-w-0">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                        <h4 className={`text-base font-bold tracking-tight transition-all duration-300 ${completed ? 'text-slate-400 line-through font-medium' : 'text-soft-dark'}`}>
                            {topic.title}
                        </h4>
                        <div className="flex items-center gap-2 shrink-0">
                            <div className="flex items-center gap-1 px-2.5 py-0.5 bg-slate-100 rounded-md text-[10px] font-black text-secondary tracking-wider uppercase">
                                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                {topic.estimated_hours}h
                            </div>
                        </div>
                    </div>

                    <p className={`text-sm font-medium leading-relaxed mb-5 ${completed ? 'text-slate-400' : 'text-secondary'}`}>
                        {topic.description}
                    </p>

                    {/* Resources Section */}
                    {topic.resources && topic.resources.length > 0 && (
                        <div className="mt-4 pt-4 border-t border-slate-50">
                            <div className="flex items-center gap-2 mb-4">
                                <div className="w-0.5 h-3 bg-primary/40 rounded-full"></div>
                                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Recommended Documentation</span>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                {topic.resources.map((resource, idx) => (
                                    <ResourceCard key={idx} resource={resource} />
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default TopicItem;


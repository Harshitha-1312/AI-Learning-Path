function ResourceCard({ resource }) {
    const getTypeIcon = (type) => {
        const icons = {
            article: '📄',
            video: '🎥',
            course: '🎓',
            book: '📚',
            documentation: '📖',
        };
        return icons[type] || '📌';
    };

    const getTypeColor = (type) => {
        const colors = {
            article: 'bg-pastel-blue text-blue-600 border-blue-100',
            video: 'bg-pastel-pink text-pink-600 border-pink-100',
            course: 'bg-pastel-purple text-purple-600 border-purple-100',
            book: 'bg-pastel-yellow text-amber-600 border-amber-100',
            documentation: 'bg-pastel-green text-emerald-600 border-emerald-100',
        };
        return colors[type] || 'bg-slate-100 text-slate-600 border-slate-200';
    };

    return (
        <a
            href={resource.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group block p-4 bg-white border border-slate-100 rounded-2xl hover:shadow-lg hover:shadow-slate-200/50 hover:border-primary/20 transition-all duration-300"
        >
            <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-xl shrink-0 group-hover:scale-110 transition-transform duration-300">
                    {getTypeIcon(resource.type)}
                </div>
                <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                        <h4 className="font-bold text-slate-800 text-sm truncate max-w-[150px]">{resource.title}</h4>
                        <span className={`text-[10px] uppercase font-black px-2 py-0.5 rounded-md border ${getTypeColor(resource.type)}`}>
                            {resource.type}
                        </span>
                    </div>
                    <p className="text-xs font-medium text-slate-500 line-clamp-2 leading-relaxed">
                        {resource.description}
                    </p>
                </div>
                <svg className="w-4 h-4 text-slate-300 group-hover:text-primary transition-colors shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
            </div>
        </a>
    );
}

export default ResourceCard;

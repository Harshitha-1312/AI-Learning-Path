import { useState } from 'react';

function ProfileForm({ onSubmit, loading }) {
    const [formData, setFormData] = useState({
        learning_goal: '',
        experience_level: 'Beginner',
        hours_per_week: 10,
        learning_style: 'Mixed',
        constraints: '',
    });

    const [errors, setErrors] = useState({});

    const validate = () => {
        const newErrors = {};

        if (formData.learning_goal.length < 10) {
            newErrors.learning_goal = 'Learning goal must be at least 10 characters';
        }

        if (formData.hours_per_week < 1 || formData.hours_per_week > 40) {
            newErrors.hours_per_week = 'Hours per week must be between 1 and 40';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (validate()) {
            onSubmit(formData);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-8 font-inter">
            {/* Learning Goal */}
            <div className="animate-slide-up" style={{ animationDelay: '0.1s' }}>
                <label className="label-standard flex items-center gap-2">
                    <svg className="w-4 h-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                    Learning Objective
                </label>
                <textarea
                    name="learning_goal"
                    value={formData.learning_goal}
                    onChange={handleChange}
                    placeholder="e.g., Master backend engineering with Go and distributed systems architecture..."
                    className={`input-field h-28 resize-none font-medium ${errors.learning_goal ? 'border-red-400 focus:ring-red-100' : ''}`}
                    disabled={loading}
                />
                {errors.learning_goal && (
                    <p className="text-red-500 text-[11px] font-bold mt-1.5 ml-1 flex items-center gap-1 uppercase tracking-wider">
                        <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" /></svg>
                        {errors.learning_goal}
                    </p>
                )}
            </div>

            {/* Experience Level */}
            <div className="animate-slide-up" style={{ animationDelay: '0.2s' }}>
                <label className="label-standard flex items-center gap-2">
                    <svg className="w-4 h-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 002 2h2a2 2 0 002-2" /></svg>
                    Current Experience Level
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {['Beginner', 'Intermediate', 'Advanced'].map(level => (
                        <label key={level} className={`
                            relative flex items-center justify-center py-3 rounded-lg border cursor-pointer transition-all duration-200
                            ${formData.experience_level === level
                                ? 'border-primary bg-primary/5 ring-1 ring-primary/20'
                                : 'border-border-color bg-white hover:border-slate-300'}
                        `}>
                            <input
                                type="radio"
                                name="experience_level"
                                value={level}
                                checked={formData.experience_level === level}
                                onChange={handleChange}
                                className="sr-only"
                                disabled={loading}
                            />
                            <span className={`text-sm font-bold ${formData.experience_level === level ? 'text-primary' : 'text-secondary'}`}>
                                {level}
                            </span>
                        </label>
                    ))}
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Hours Per Week */}
                <div className="animate-slide-up" style={{ animationDelay: '0.3s' }}>
                    <label className="label-standard flex items-center gap-2">
                        <svg className="w-4 h-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                        Weekly Commitment
                    </label>
                    <div className="relative">
                        <input
                            type="number"
                            name="hours_per_week"
                            value={formData.hours_per_week}
                            onChange={handleChange}
                            min="1"
                            max="40"
                            className={`input-field font-bold ${errors.hours_per_week ? 'border-red-400' : ''}`}
                            disabled={loading}
                        />
                        <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 text-xs font-bold uppercase tracking-wider">hrs / week</span>
                    </div>
                </div>

                {/* Learning Style */}
                <div className="animate-slide-up" style={{ animationDelay: '0.4s' }}>
                    <label className="label-standard flex items-center gap-2">
                        <svg className="w-4 h-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>
                        Learning Methodology
                    </label>
                    <div className="relative">
                        <select
                            name="learning_style"
                            value={formData.learning_style}
                            onChange={handleChange}
                            className="input-field appearance-none font-bold pr-10"
                            disabled={loading}
                        >
                            <option value="Visual learner">Visual focus</option>
                            <option value="Reading-focused">Theoretical / Reading</option>
                            <option value="Hands-on practice">Practical / Hands-on</option>
                            <option value="Mixed">Adaptive Mixed</option>
                        </select>
                        <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" /></svg>
                        </div>
                    </div>
                </div>
            </div>

            {/* Constraints */}
            <div className="animate-slide-up" style={{ animationDelay: '0.5s' }}>
                <label className="label-standard flex items-center gap-2">
                    <svg className="w-4 h-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                    Additional Constraints
                </label>
                <textarea
                    name="constraints"
                    value={formData.constraints}
                    onChange={handleChange}
                    placeholder="e.g., Focus on open-source tools, include weekly self-assessments..."
                    className="input-field h-20 resize-none font-medium"
                    disabled={loading}
                />
            </div>

            {/* Submit Button */}
            <button
                type="submit"
                disabled={loading}
                className="btn-primary w-full h-14 text-base shadow-lg shadow-primary/10 relative overflow-hidden active:scale-[0.99] transition-all"
            >
                {loading ? (
                    <div className="flex items-center gap-2 font-bold">
                        <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        Initializing Generation...
                    </div>
                ) : (
                    <div className="flex items-center gap-2 font-bold">
                        Architect My Path
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                    </div>
                )}
            </button>
        </form>
    );
}

export default ProfileForm;

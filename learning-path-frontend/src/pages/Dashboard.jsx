import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import PhaseCard from '../components/PhaseCard';
import ProgressBar from '../components/ProgressBar';
import TimelineView from '../components/TimelineView';
import LoadingSpinner from '../components/LoadingSpinner';
import { curriculumAPI, progressAPI } from '../services/api';

function Dashboard() {
    const { curriculumId } = useParams();
    const navigate = useNavigate();

    const [curriculum, setCurriculum] = useState(null);
    const [completedTopics, setCompletedTopics] = useState({});
    const [progressStats, setProgressStats] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        loadCurriculum();
        loadProgress();
    }, [curriculumId]);

    const loadCurriculum = async () => {
        try {
            const response = await curriculumAPI.get(curriculumId);
            setCurriculum(response.data);
            setLoading(false);
        } catch (err) {
            console.error('Error loading curriculum:', err);
            setError('Failed to load curriculum');
            setLoading(false);
        }
    };

    const loadProgress = async () => {
        try {
            const response = await progressAPI.getStats(curriculumId);
            setProgressStats(response.data);
            const completed = {};
            setCompletedTopics(completed);
        } catch (err) {
            console.error('Error loading progress:', err);
        }
    };

    const handleToggleComplete = async (phaseNumber, topicIndex, completed) => {
        try {
            await progressAPI.markTopicComplete(curriculumId, phaseNumber, topicIndex, completed);
            const key = `${phaseNumber}-${topicIndex}`;
            setCompletedTopics(prev => ({ ...prev, [key]: completed }));
            loadProgress();
        } catch (err) {
            console.error('Error updating progress:', err);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-ui-bg flex items-center justify-center font-inter">
                <LoadingSpinner message="Synchronizing your learning roadmap..." />
            </div>
        );
    }

    if (error || !curriculum) {
        return (
            <div className="min-h-screen bg-ui-bg flex items-center justify-center p-6 font-inter">
                <div className="card-professional max-w-md text-center p-12">
                    <div className="w-16 h-16 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto mb-6">
                        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                    </div>
                    <p className="text-soft-dark font-black text-xl mb-2">System Interruption</p>
                    <p className="text-secondary text-sm mb-8">{error || 'Unable to retrieve the requested curriculum architecture.'}</p>
                    <Link to="/" className="btn-primary w-full">
                        Return to Control Center
                    </Link>
                </div>
            </div>
        );
    }

    const data = curriculum.curriculum_data;
    const currentPhase = 1;

    return (
        <div className="min-h-screen bg-ui-bg font-inter pb-20">
            {/* Professional Header - Now scrolls with page */}
            <div className="bg-white/50 border-b border-slate-100 pt-12 pb-16">
                <div className="container mx-auto px-6">
                    <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-8">
                        <div className="animate-slide-up flex-1">
                            <Link to="/" className="flex items-center gap-2 mb-8 group w-fit">
                                <div className="w-6 h-6 bg-primary rounded flex items-center justify-center text-white text-[10px] font-black group-hover:scale-105 transition-transform">P</div>
                                <span className="text-sm font-outfit font-black tracking-tight text-soft-dark">PathWise<span className="text-primary">.ai</span></span>
                            </Link>
                            <h1 className="text-4xl md:text-5xl font-outfit font-black text-soft-dark tracking-tight leading-tight max-w-4xl mb-6">
                                {data.learning_goal}
                            </h1>
                            <div className="flex flex-wrap items-center gap-3">
                                <div className="status-badge-primary lowercase flex items-center gap-1.5">
                                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                    {data.total_duration_weeks} Weeks Est.
                                </div>
                                <div className="px-3 py-1 bg-slate-900/5 rounded-full text-[11px] font-black text-slate-500 border border-slate-900/5 uppercase tracking-wider">
                                    {data.phases.length} Execution Phases
                                </div>
                                <div className="px-3 py-1 bg-accent/10 rounded-full text-[11px] font-black text-accent border border-accent/20 uppercase tracking-wider flex items-center gap-1.5">
                                    <span className="w-1.5 h-1.5 bg-accent rounded-full animate-pulse"></span>
                                    AI-Optimized Context
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-6 mt-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    {/* Left Column - Stats & Roadmap */}
                    <div className="lg:col-span-8 space-y-8">
                        {/* Summary Stats */}
                        {progressStats && (
                            <div className="card-professional animate-fade-in">
                                <ProgressBar percentage={progressStats.completion_percentage} />
                            </div>
                        )}

                        {/* Visual Roadmap */}
                        <div className="animate-fade-in" style={{ animationDelay: '0.1s' }}>
                            <TimelineView phases={data.phases} currentPhase={currentPhase} />
                        </div>

                        {/* Journey Objectives */}
                        <div className="space-y-6 pt-10">
                            <div className="flex items-center gap-4 px-2">
                                <h2 className="text-2xl font-outfit font-black text-soft-dark tracking-tight">Designed Roadmap</h2>
                                <div className="h-px bg-border-color grow"></div>
                            </div>
                            <div className="grid gap-8">
                                {data.phases.map((phase, i) => (
                                    <div key={phase.phase_number} className="animate-slide-up" style={{ animationDelay: `${i * 0.1}s` }}>
                                        <PhaseCard
                                            phase={phase}
                                            completedTopics={completedTopics}
                                            onToggleComplete={handleToggleComplete}
                                        />
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Right Column - Sidebar Context */}
                    <div className="lg:col-span-4 space-y-6">
                        {/* Removed sticky positioning from this card */}
                        <div className="card-professional">
                            <h3 className="text-sm font-black text-soft-dark uppercase tracking-[0.2em] mb-8 border-b border-slate-100 pb-4">Structural context</h3>

                            <div className="space-y-8">
                                <div className="flex items-start gap-4">
                                    <div className="w-10 h-10 rounded-lg bg-primary/5 flex items-center justify-center shrink-0 text-primary transition-transform group-hover:scale-110">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 002 2h2a2 2 0 002-2" /></svg>
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Expertise Tier</p>
                                        <p className="font-bold text-soft-dark">{curriculum.profile?.experience_level || 'Beginner'}</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="w-10 h-10 rounded-lg bg-accent/5 flex items-center justify-center shrink-0 text-accent transition-transform group-hover:scale-110">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Learning Style</p>
                                        <p className="font-bold text-soft-dark">{curriculum.profile?.learning_style || 'Mixed'}</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="w-10 h-10 rounded-lg bg-orange-50 flex items-center justify-center shrink-0 text-orange-600 transition-transform group-hover:scale-110">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Time scheduled</p>
                                        <p className="font-bold text-soft-dark">{curriculum.profile?.hours_per_week || '10'} hours/week</p>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-12 pt-8 border-t border-slate-100">
                                <div className="bg-slate-900 rounded-xl p-6 text-white text-center shadow-lg shadow-primary/5">
                                    <p className="text-xs opacity-70 mb-4 font-semibold tracking-wide uppercase">Requires Changes?</p>
                                    <Link to="/setup" className="btn-ghost !bg-white/10 !text-white hover:!bg-white/20 !w-full !rounded-lg text-sm font-bold">
                                        Re-Design Learning Path
                                    </Link>
                                </div>
                            </div>
                        </div>

                        {/* Milestones Card - Simplified */}
                        {data.milestones && data.milestones.length > 0 && (
                            <div className="card-professional !bg-accent/5 !border-accent/10">
                                <h3 className="text-sm font-black mb-6 flex items-center gap-2 text-accent uppercase tracking-widest">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                    Key Deliverables
                                </h3>
                                <div className="space-y-3">
                                    {data.milestones.map((milestone, idx) => (
                                        <div key={idx} className="flex items-start gap-3 group">
                                            <div className="w-1.5 h-1.5 bg-accent/40 rounded-full mt-1.5 shrink-0 group-hover:scale-150 transition-transform"></div>
                                            <span className="text-xs font-bold text-soft-dark/80 tracking-tight leading-relaxed">{milestone}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Dashboard;
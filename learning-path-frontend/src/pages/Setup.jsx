import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import ProfileForm from '../components/ProfileForm';
import { profileAPI, curriculumAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

function Setup() {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const { user, logout } = useAuth();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    const handleSubmit = async (formData) => {
        setLoading(true);
        setError('');

        try {
            const profileResponse = await profileAPI.create(formData);
            const profileId = profileResponse.data.id;
            const curriculumResponse = await curriculumAPI.generate(profileId);
            const curriculumId = curriculumResponse.data.id;
            navigate(`/dashboard/${curriculumId}`);
        } catch (err) {
            console.error('Error creating learning path:', err);
            setError(
                err.response?.data?.detail ||
                'Failed to create learning path. Please check your connection and try again.'
            );
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-ui-bg font-inter">
            {/* Header */}
            <header className="glass-header px-6 py-4">
                <div className="container mx-auto flex justify-between items-center">
                    <Link to="/" className="flex items-center gap-2 group">
                        <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white font-black group-hover:scale-105 transition-transform">P</div>
                        <span className="text-xl font-outfit font-black tracking-tight text-soft-dark">PathWise</span>
                    </Link>
                    <div className="flex items-center gap-4">
                        {user && (
                            <span className="text-xs font-semibold text-secondary hidden md:block">
                                👋 {user.name}
                            </span>
                        )}
                        <div className="text-xs font-bold text-secondary uppercase tracking-[0.2em]">Step 01: Profile Definition</div>
                        <button
                            onClick={handleLogout}
                            className="text-xs font-bold text-secondary hover:text-red-500 transition-colors uppercase tracking-wider"
                        >
                            Sign Out
                        </button>
                    </div>
                </div>
            </header>

            <div className="container mx-auto px-6 py-20 relative">
                {/* Background Decoration */}
                <div className="absolute top-20 right-0 w-96 h-96 bg-primary/5 blur-[100px] rounded-full -z-10"></div>
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 blur-[100px] rounded-full -z-10"></div>

                <div className="max-w-3xl mx-auto">
                    <div className="mb-12 animate-slide-up">
                        <h1 className="text-4xl font-outfit font-black text-soft-dark mb-4 tracking-tight">
                            Define your <span className="text-primary italic">learning objective.</span>
                        </h1>
                        <p className="text-secondary font-medium leading-relaxed">
                            Provide details about your current expertise and target goals. Our AI uses this data to engineer a curriculum specifically for your success.
                        </p>
                    </div>

                    <div className="card-professional shadow-xl shadow-primary/5 relative overflow-hidden animate-fade-in" style={{ animationDelay: '0.1s' }}>
                        {error && (
                            <div className="mb-8 p-4 bg-red-50 border border-red-100 rounded-xl text-red-600 animate-slide-up flex items-start gap-3">
                                <svg className="w-5 h-5 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                                <div>
                                    <p className="font-bold text-sm mb-1">Execution Error</p>
                                    <p className="text-xs opacity-80">{error}</p>
                                </div>
                            </div>
                        )}

                        <ProfileForm onSubmit={handleSubmit} loading={loading} />
                    </div>
                </div>

                {/* Professional Loading State */}
                {loading && (
                    <div className="fixed inset-0 bg-soft-dark/40 backdrop-blur-sm z-50 flex items-center justify-center p-6 animate-fade-in">
                        <div className="bg-white rounded-2xl max-w-sm w-full p-10 flex flex-col items-center shadow-2xl border border-border-color">
                            <div className="w-16 h-16 relative mb-8">
                                <div className="absolute inset-0 border-4 border-slate-100 rounded-full"></div>
                                <div className="absolute inset-0 border-4 border-t-primary rounded-full animate-spin"></div>
                            </div>
                            <h3 className="text-xl font-bold text-soft-dark mb-2">Analyzing Data</h3>
                            <p className="text-secondary text-sm text-center font-medium leading-relaxed">
                                Our AI is constructing your personalized learning architecture. This typically takes 10-15 seconds.
                            </p>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

export default Setup;


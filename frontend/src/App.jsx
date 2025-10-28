// src/App.jsx
import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
// NOTE: ALL FIREBASE/FIRESTORE IMPORTS HAVE BEEN REMOVED FOR STABILITY.

// --- Icon Components ---
const ArrowLeftIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" /></svg>);
const CheckCircleIcon = () => ( <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg> );
const XCircleIcon = () => ( <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 inline-block" fill="currentColor"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg> );
const BeakerIcon = () => ( <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 inline-block" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547a2 2 0 00-.547 1.806l.443 2.216a2 2 0 001.284 1.572l1.086.543a2 2 0 002.19.006l1.086-.543a2 2 0 001.284-1.572l.443-2.216a2 2 0 00-.547-1.806zM15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg> );
const LinkIcon = () => ( <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 inline-block" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.102 1.101" /></svg> );
const StarIcon = ({ filled = false, size = 5 }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill={filled ? "currentColor" : "none"} stroke="currentColor" className={`h-${size} w-${size} transition-colors duration-200`} style={{color: filled ? '#facc15' : '#4b5563'}}>
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.817 2.045a1 1 0 00-.363 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.817-2.045a1 1 0 00-1.175 0l-2.817 2.045c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.05 8.72a1 1 0 01.588-1.81h3.462a1 1 0 00.95-.69l1.07-3.292z" strokeWidth={filled ? 0 : 1} fillRule="evenodd" clipRule="evenodd" />
    </svg>
);

// --- Background Component ---
const Background = () => (
    <>
        <div className="absolute inset-0 -z-10 h-full w-full bg-gray-900 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px]"></div>
        <div className="absolute left-0 top-0 -z-10 h-1/3 w-full bg-gradient-to-b from-blue-900/30 to-transparent"></div>
    </>
);

// --- New Enhanced Nokia Snake Animation ---
const NokiaSnakeAnimation = () => {
    const [snake, setSnake] = useState([{ x: 0, y: 0 }]);
    const containerRef = useRef(null);
    const segmentSize = 12; // Controls segment size and speed
    const animationSpeed = 100; // Faster speed

    useEffect(() => {
        const animateSnake = () => {
            if (!containerRef.current) return;
            const containerWidth = containerRef.current.offsetWidth;
            
            setSnake(prevSnake => {
                const newHead = { ...prevSnake[0] };
                newHead.x += segmentSize;

                if (newHead.x > containerWidth + segmentSize * 8) {
                    return [{ x: -segmentSize * 8, y: 0 }];
                }

                const newSnake = [newHead, ...prevSnake];
                if (newSnake.length > 8) { // Length of the snake
                    newSnake.pop();
                }
                return newSnake;
            });
        };

        const intervalId = setInterval(animateSnake, animationSpeed);
        return () => clearInterval(intervalId);
    }, []);

    return (
        <div ref={containerRef} className="relative w-full max-w-4xl mx-auto h-4 overflow-hidden mt-12">
            {snake.map((segment, index) => (
                <div
                    key={index}
                    className="absolute h-3 w-3 bg-yellow-400 rounded-sm shadow-lg shadow-yellow-400/50"
                    style={{
                        left: `${segment.x}px`,
                        top: '2px',
                        opacity: 1 - (index / snake.length) * 0.7, // Tail fades
                    }}
                />
            ))}
        </div>
    );
};


// --- Landing Page Component ---
const LandingPage = ({ onGetStarted }) => (
    <div className="container mx-auto max-w-5xl p-4 sm:p-8 flex flex-col min-h-screen justify-center text-center animate-text-fade-in">
        <header className="relative mb-12"><div className="absolute -top-40 left-1/2 -translate-x-1/2 w-96 h-96 bg-[radial-gradient(ellipse_at_center,_rgba(59,130,246,0.2)_0%,_rgba(23,37,84,0.0)_70%)] -z-10"></div><h1 className="text-5xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-teal-200 leading-tight">Welcome to Med-Verify</h1><p className="text-lg text-gray-400 mt-4 max-w-2xl mx-auto">Your Trusted Medical News Detection Platform</p></header>
        <section className="mb-12"><p className="text-lg text-gray-300 max-w-3xl mx-auto">Med-Verify leverages advanced AI technologies to identify misinformation in medical news, ensuring you stay informed with trustworthy health information.</p>
            <button onClick={onGetStarted} className="mt-8 bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-10 rounded-lg text-lg transition-all duration-300 ease-in-out transform hover:scale-105">Get Started</button>
        </section>
        <section className="grid md:grid-cols-3 gap-8 text-left max-w-4xl mx-auto">
            <div className="bg-gray-800/50 p-6 rounded-lg border border-white/10 transition-all duration-300 hover:border-blue-400/50 hover:scale-105"><div className="flex items-center mb-2"><span className="text-2xl font-bold text-blue-400 mr-4">1</span><h3 className="font-semibold">Input News Snippet</h3></div><p className="text-gray-400 text-sm">Paste any medical text or article URL for analysis.</p></div>
            <div className="bg-gray-800/50 p-6 rounded-lg border border-white/10 transition-all duration-300 hover:border-blue-400/50 hover:scale-105"><div className="flex items-center mb-2"><span className="text-2xl font-bold text-blue-400 mr-4">2</span><h3 className="font-semibold">AI-Powered Analysis</h3></div><p className="text-gray-400 text-sm">Our engine cross-references trusted medical sources in real-time.</p></div>
            <div className="bg-gray-800/50 p-6 rounded-lg border border-white/10 transition-all duration-300 hover:border-blue-400/50 hover:scale-105"><div className="flex items-center mb-2"><span className="text-2xl font-bold text-blue-400 mr-4">3</span><h3 className="font-semibold">Instant Detection Results</h3></div><p className="text-gray-400 text-sm">Receive a clear credibility score and evidence-based verdict.</p></div>
        </section>
        <NokiaSnakeAnimation />
    </div>
);

// --- User Login/Signup Page (STATIC - NO FIRESTORE/AUTH) ---
const LoginPage = ({ onLogin }) => {
    const [activeTab, setActiveTab] = useState('userSignup');
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loginEmail, setLoginEmail] = useState('');
    const [loginPassword, setLoginPassword] = useState('');
    const [authError, setAuthError] = useState('');

    // --- STATIC AUTH HANDLER ---
    const handleAuth = async (isSignup, isDoctor) => {
        setAuthError('');
        
        // --- SIMULATE SUCCESSFUL LOGIN/SIGNUP ---
        const userEmail = isSignup ? email : loginEmail;
        const displayName = isSignup ? username : loginEmail.split('@')[0];
        
        // This object simulates the successful return of a user object.
        onLogin({ 
            uid: 'demo-user-12345',
            username: displayName || userEmail.split('@')[0] || 'Guest',
            email: userEmail,
            isDoctor: isDoctor,
            // Only a doctor signup results in verified status (for demo purposes)
            isDoctorVerified: isDoctor ? true : false, 
        });
    };
    
    // --- DOCTOR SIGNUP TAB ---
    const DoctorSignupTab = ({ setUploadedFile, uploadedFile, setFileName }) => {
        // Local state for doctor inputs
        const [drUsername, setDrUsername] = useState('');
        const [drEmail, setDrEmail] = useState('');
        const [drPassword, setDrPassword] = useState('');

        return (
            <form onSubmit={(e) => {
                e.preventDefault();
                if (!uploadedFile) {
                    setAuthError("Please upload your degree proof.");
                    return;
                }
                // Update parent state before simulating login
                setUsername(drUsername);
                setEmail(drEmail);
                setPassword(drPassword);
                handleAuth(true, true);
            }}>
                <input type="text" placeholder="Username" value={drUsername} onChange={(e) => setDrUsername(e.target.value)} required className="w-full p-4 text-base bg-gray-900 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none mb-4" />
                <input type="email" placeholder="Email Address" value={drEmail} onChange={(e) => setDrEmail(e.target.value)} required className="w-full p-4 text-base bg-gray-900 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none mb-4" />
                <input type="password" placeholder="Password" value={drPassword} onChange={(e) => setDrPassword(e.target.value)} required className="w-full p-4 text-base bg-gray-900 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none mb-4" />
                
                <div className='mb-6'>
                    <label className="block text-gray-400 mb-2 text-sm">Upload Medical Degree/Proof (Required)</label>
                    <input 
                        type="file" 
                        onChange={(e) => {
                            const file = e.target.files[0];
                            if (file) {
                                setFileName(file.name);
                                const reader = new FileReader();
                                reader.onloadend = () => setUploadedFile(reader.result);
                                reader.readAsDataURL(file);
                            }
                        }} 
                        accept="image/*,application/pdf"
                        required
                        className="w-full text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-500/10 file:text-blue-300 hover:file:bg-blue-500/20"
                    />
                </div>

                <button type="submit" className="w-full bg-teal-600 hover:bg-teal-700 text-white font-bold py-4 text-lg rounded-lg transition-all duration-300">Register & Submit for Verification</button>
                <p className="text-sm text-gray-400 mt-6 text-center">Your account will be pending until verification is complete.</p>
            </form>
        );
    };

    // --- USER SIGNUP TAB ---
    const UserSignupTab = () => {
        // Local state for user signup inputs
        const [userUsername, setUserUsername] = useState('');
        const [userEmail, setUserEmail] = useState('');
        const [userPassword, setUserPassword] = useState('');

        return (
            <form onSubmit={(e) => {
                e.preventDefault();
                // Update parent state before simulating login
                setUsername(userUsername);
                setEmail(userEmail);
                setPassword(userPassword);
                handleAuth(true, false);
            }}>
                <input type="text" placeholder="Username" value={userUsername} onChange={(e) => setUserUsername(e.target.value)} required className="w-full p-4 text-base bg-gray-900 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none mb-4" />
                <input type="email" placeholder="Email Address" value={userEmail} onChange={(e) => setUserEmail(e.target.value)} required className="w-full p-4 text-base bg-gray-900 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none mb-4" />
                <input type="password" placeholder="Password" value={userPassword} onChange={(e) => setUserPassword(e.target.value)} required className="w-full p-4 text-base bg-gray-900 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none mb-4" />
                <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 text-lg rounded-lg transition-all duration-300">Sign Up as User</button>
                <p className="text-sm text-gray-400 mt-6 text-center">Join Med-Verify to access AI verification tools.</p>
            </form>
        );
    };

    // --- LOGIN TAB ---
    const LoginTab = () => {
        // Local state for login inputs
        const [localLoginEmail, setLocalLoginEmail] = useState('');
        const [localLoginPassword, setLocalLoginPassword] = useState('');
        
        return (
            <form onSubmit={(e) => {
                e.preventDefault();
                // Update parent state before simulating login
                setLoginEmail(localLoginEmail);
                setLoginPassword(localLoginPassword);
                handleAuth(false, false);
            }}>
                <input type="email" placeholder="Email or Username" value={localLoginEmail} onChange={(e) => setLocalLoginEmail(e.target.value)} required className="w-full p-4 text-base bg-gray-900 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none mb-4" />
                <input type="password" placeholder="Password" value={localLoginPassword} onChange={(e) => setLocalLoginPassword(e.target.value)} required className="w-full p-4 text-base bg-gray-900 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none mb-6" />
                <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 text-lg rounded-lg transition-all duration-300">Sign In</button>
                <p className="text-sm text-gray-400 mt-4 text-center">Forgot your password?</p>
            </form>
        );
    };

    const tabStyles = "w-1/3 py-3 text-center font-semibold text-lg transition-colors duration-300 cursor-pointer";
    const activeTabStyles = "text-white bg-blue-600";
    const inactiveTabStyles = "text-gray-400 bg-gray-800 hover:bg-gray-700";

    const [uploadedFile, setUploadedFile] = useState(null);
    const [fileName, setFileName] = useState('');

    return ( 
        <div className="container mx-auto p-4 sm:p-8 flex flex-col min-h-screen justify-center animate-text-fade-in">
            <div className="max-w-md mx-auto w-full bg-gray-800/50 rounded-xl shadow-2xl border border-blue-400/20 overflow-hidden">
                <div className="flex">
                    <div onClick={() => setActiveTab('userSignup')} className={`${tabStyles} ${activeTab === 'userSignup' ? activeTabStyles : inactiveTabStyles} rounded-tl-xl`}>User Sign Up</div>
                    <div onClick={() => setActiveTab('doctorSignup')} className={`${tabStyles} ${activeTab === 'doctorSignup' ? 'bg-teal-600 text-white' : inactiveTabStyles}`}>Doctor Sign Up</div>
                    <div onClick={() => setActiveTab('login')} className={`${tabStyles} ${activeTab === 'login' ? activeTabStyles : inactiveTabStyles} rounded-tr-xl`}>Login</div>
                </div>
                <div className="p-8">
                    {authError && <p className="text-red-400 bg-red-900/30 p-3 rounded-lg mb-4 text-center">{authError}</p>}
                    <h2 className="text-3xl font-bold text-white mb-6">
                        {activeTab === 'userSignup' && 'Create User Account'}
                        {activeTab === 'doctorSignup' && 'Doctor Registration'}
                        {activeTab === 'login' && 'Sign In'}
                    </h2>
                    {/* Only render the active tab content to prevent invisible input conflicts */}
                    {activeTab === 'userSignup' && <UserSignupTab />}
                    {activeTab === 'doctorSignup' && <DoctorSignupTab setUploadedFile={setUploadedFile} uploadedFile={uploadedFile} setFileName={setFileName} />}
                    {activeTab === 'login' && <LoginTab />}
                </div>
            </div>
        </div>
    );
};

// --- Main App Components ---
const CircularProgress = ({ status, isFinishing }) => { const stages = ['Extracting keywords','Checking sources','Compiling results','Final verdict']; const radius = 80; const circumference = 2 * Math.PI * radius; return (<div className="relative w-64 h-64 flex flex-col items-center justify-center"><svg width="256" height="256" viewBox="0 0 256 256" className={`absolute inset-0 animate-spin transition-opacity duration-500 ${isFinishing ? 'opacity-0' : 'opacity-100'}`} style={{ animationDuration: '4.5s', animationTimingFunction: 'linear' }}><circle cx="128" cy="128" r={radius} fill="none" stroke="url(#revolveGradient)" strokeWidth="8" strokeLinecap="round" strokeDasharray={`${circumference / 4} ${circumference}`} /><defs><linearGradient id="revolveGradient" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stopColor="#22d3ee" /><stop offset="100%" stopColor="#3b82f6" /></linearGradient></defs></svg><div className={`w-full h-full rounded-full flex items-center justify-center bg-[radial-gradient(ellipse_at_center,_rgba(191,219,254,0.15)_0%,_rgba(59,130,246,0.1)_40%,_rgba(23,37,84,0.1)_100%)] ${status === 3 ? 'animate-celebrate-glow' : ''}`}><div className="absolute inset-0 rounded-full shadow-[inset_0px_0px_30px_rgba(0,0,0,0.5)]"></div><div className="relative h-20 w-40 text-center flex items-center justify-center">{stages.map((stage, index) => (status === index && (<p key={stage} className="absolute text-center text-white animate-text-fade-in font-semibold text-lg">{stage}</p>)))}</div></div></div>); };
const ReportCard = ({ data }) => { const getScoreStyles = (score) => { if (score < 30) return { color: '#ef4444', ring: 'ring-red-500', bg: 'bg-red-900/50', glow: 'shadow-[0_0_20px_theme(colors.red.500/0.3)]' }; if (score < 70) return { color: '#f59e0b', ring: 'ring-amber-500', bg: 'bg-amber-900/50', glow: 'shadow-[0_0_20px_theme(colors.amber.500/0.3)]' }; return { color: '#22c55e', ring: 'ring-green-500', bg: 'bg-green-900/50', glow: 'shadow-[0_0_20px_theme(colors.green.500/0.3)]' }; }; const styles = getScoreStyles(data.credibility_score); const getVerdictText = (judgment) => { const verdicts = {'Contradicted': 'Highly Unreliable', 'Supported': 'Likely Reliable', 'Unsupported/Neutral': 'Uncertain / Neutral'}; return verdicts[judgment] || 'Analysis Inconclusive'; }; return (<div className={`mt-8 p-6 bg-gray-800/50 backdrop-blur-sm rounded-xl shadow-2xl border border-blue-400/20 ring-1 ring-inset ring-white/10 animate-text-fade-in ${styles.glow} transition-shadow duration-500`}><div className="flex justify-between items-start"><h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-teal-200 mb-6">Analysis Report</h2></div><div className="grid md:grid-cols-2 gap-6 items-center"><div className="flex flex-col items-center justify-center p-4"><div className={`relative w-40 h-40 flex items-center justify-center rounded-full ${styles.bg}`}><div className={`absolute inset-0 rounded-full ring-4 ${styles.ring} ring-opacity-50`}></div><div className={`absolute inset-0 rounded-full ring-2 ${styles.ring}`}></div><span className="text-5xl font-bold" style={{ color: styles.color }}>{data.credibility_score}<span className="text-3xl text-gray-400">/100</span></span></div><p className="mt-4 text-xl font-semibold" style={{ color: styles.color }}>{getVerdictText(data.llm_judgment)}</p></div><div className="space-y-4 text-gray-300 text-sm"><div><h3 className="font-semibold text-white/80 flex items-center"><XCircleIcon/>Verdict</h3><p className="ml-7 pl-1 border-l border-gray-600">{data.llm_judgment}</p></div><div><h3 className="font-semibold text-white/80 flex items-center"><CheckCircleIcon/>Evidence Summary</h3><p className="ml-7 pl-1 border-l border-gray-600">{data.reasoning}</p></div><div><h3 className="font-semibold text-white/80 flex items-center"><BeakerIcon/>Key Terms Extracted</h3><div className="ml-7 pl-1 border-l border-gray-600 flex flex-wrap gap-2 mt-1">{data.extracted_terms.map(term => (<span key={term} className="font-mono bg-gray-700/50 text-blue-300 px-2 py-1 rounded-md text-xs">{term}</span>))}</div></div><div><h3 className="font-semibold text-white/80">Source Analyzed</h3><p className="text-blue-400 break-all text-xs ml-7 pl-1 border-l border-gray-600">{data.source_origin}</p></div>

{/* --- REFERENCE LINKS SECTION --- */}
<div>
    <h3 className="font-semibold text-white/80 flex items-center"><LinkIcon/> Reference Links</h3>
    <div className="ml-7 pl-1 border-l border-gray-600 mt-1 space-y-2">
        {/* Check if links exist and the list is not empty */}
        {data.reference_links && data.reference_links.length > 0 ? (
            data.reference_links.map((link, index) => (
                <a 
                    key={index} 
                    href={link.url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="block text-xs text-blue-400 hover:text-blue-300 hover:underline truncate"
                    title={link.title || link.url} 
                >
                    {link.title || link.url}
                </a>
            ))
        ) : (
            /* Show this if no links are provided */
            <p className="text-xs text-gray-500">No reference links provided.</p>
        )}
    </div>
</div>
{/* --- END OF REFERENCE LINKS SECTION --- */}

</div></div><p className="mt-6 text-xs text-center text-amber-400 bg-amber-900/50 p-2 rounded-lg border border-amber-500/30"><strong>Disclaimer:</strong> This is an AI-powered analysis and not a substitute for professional medical advice.</p></div>); };

// --- PLACEHOLDER PAGE COMPONENTS ---
const PreviousHistoryPage = () => <div className="text-center"><h1 className="text-4xl font-bold">Previous History</h1><p className="mt-4 text-gray-400">Your past verification history will be displayed here.</p></div>;

// --- CORE Q&A COMPONENTS ---

// Helper to calculate score and update Firestore
const handleRateAnswer = async (questionId, answerDocId, currentRating, score) => {
    // STATIC DATA DUMMY FUNCTION
    console.log(`[Q&A SIMULATED]: Rating question ${questionId} with score ${score}`);
    // NOTE: Using console.log instead of alert() to avoid iframe blocking
};

const DoctorAnswerCard = ({ questionId, answer }) => {
    const [userRating, setUserRating] = useState(0); 

    const handleRatingClick = (score) => {
        setUserRating(score);
        handleRateAnswer(questionId, answer.id, userRating, score);
    };

    return (
        <div className="mt-4 p-4 border-l-4 border-teal-500 bg-gray-700/30 rounded-r-lg shadow-inner">
            <p className="text-sm italic text-gray-300 leading-relaxed">{answer.answer_text}</p>
            <div className="flex justify-between items-center mt-3 pt-2 border-t border-gray-600">
                <div className="flex items-center text-sm">
                    <span className="font-semibold text-teal-400 mr-2">{answer.doctor_username}</span>
                    <span className="text-xs text-gray-500">
                        {answer.average_rating ? `(${answer.average_rating.toFixed(1)}/5, ${answer.rating_count} ratings)` : '(Simulated)'}
                    </span>
                </div>
                {/* Rating Stars */}
                <div className="flex items-center space-x-1">
                    <span className="text-xs text-gray-500 mr-1">Rate:</span>
                    {[1, 2, 3, 4, 5].map(score => (
                        <div key={score} onClick={() => handleRatingClick(score)} className="cursor-pointer">
                            <StarIcon filled={score <= userRating} size={4} />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

// Main Q&A Display Page (STATIC MOCK DATA)
const AskDoctorPage = ({ currentUser }) => {
    // STATIC MOCK DATA (High-Value Feature Demonstration)
    const mockQuestions = [
        {
            id: 'q1',
            question_text: "Is the claim that 'low-carb diets cure all chronic diseases' medically verified?",
            asked_by_username: "HealthSeeker_77",
            timestamp: { seconds: Date.now() / 1000 - 86400 },
            answers: [
                {
                    id: 'a1',
                    answer_text: "There is strong evidence that low-carb diets improve specific conditions like Type 2 Diabetes management. However, claiming it cures 'all' chronic diseases is medically inaccurate sensationalism.",
                    doctor_username: "Dr. Verified (Cardiology)",
                    rating_count: 15,
                    average_rating: 4.8
                }
            ]
        },
        {
            id: 'q2',
            question_text: "What are the verified benefits of intermittent fasting?",
            asked_by_username: "FitnessFanatic",
            timestamp: { seconds: Date.now() / 1000 - 172800 },
            answers: [
                {
                    id: 'a2',
                    answer_text: "Fasting has documented benefits in weight management and improved insulin sensitivity. It's safe for most, but those with certain conditions (pregnancy, hypoglycemia) should consult their physician first.",
                    doctor_username: "Dr. Wellness (Endocrinology)",
                    rating_count: 22,
                    average_rating: 4.5
                }
            ]
        },
    ];

    const [questions, setQuestions] = useState(mockQuestions);
    const [newQuestion, setNewQuestion] = useState('');
    const [isAuthReady, setIsAuthReady] = useState(true); // Always ready now

    const handleAskQuestion = (e) => {
        e.preventDefault();
        if (!newQuestion.trim() || !currentUser) return;
        
        // Simulate posting new question to the top
        const newQ = {
            id: `q-${Date.now()}`,
            question_text: newQuestion,
            asked_by_username: currentUser.username,
            timestamp: { seconds: Date.now() / 1000 },
            answers: []
        };
        setQuestions(prev => [newQ, ...prev]);
        setNewQuestion('');
        console.log("Question posted successfully! (Simulated)");
    };
    
    const handleDoctorAnswer = (questionId, answerText) => {
        if (!answerText.trim() || !currentUser || !currentUser.isDoctorVerified) {
             alert(currentUser ? "Only Verified Doctors can submit answers." : "Please log in as a Doctor.");
             return;
        }

        const newAnswer = {
            id: `a-${Date.now()}`,
            answer_text: answerText,
            doctor_username: currentUser.username,
            rating_count: 0,
            average_rating: 0,
        };
        
        // Simulate adding the answer to the correct question
        setQuestions(prev => prev.map(q => 
            q.id === questionId ? { ...q, answers: [newAnswer, ...q.answers] } : q
        ));
        console.log("Verified answer submitted! (Simulated)");
    };


    return (
        <div className="container mx-auto max-w-4xl p-4 sm:p-8">
            <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-green-500 mb-8">Ask a Verified Doctor</h1>
            
            {/* Submit New Question Form */}
            <form onSubmit={handleAskQuestion} className="bg-gray-800/50 p-6 rounded-xl shadow-lg mb-10 border border-teal-500/30">
                <h2 className="text-xl font-semibold text-white mb-4">Ask the Community</h2>
                <textarea 
                    value={newQuestion}
                    onChange={(e) => setNewQuestion(e.target.value)}
                    placeholder="Type your medical question here..." 
                    required
                    className="w-full h-24 p-3 text-base bg-gray-900 border border-gray-600 rounded-lg focus:ring-2 focus:ring-teal-500 focus:outline-none resize-none transition duration-300" 
                />
                <button 
                    type="submit" 
                    className="mt-3 bg-teal-600 hover:bg-teal-700 text-white font-bold py-3 px-6 rounded-lg transition-all duration-300 disabled:bg-gray-600/50"
                    disabled={!currentUser}
                >
                    Post Question
                </button>
                {!currentUser && <p className="text-xs text-red-400 mt-2">Please log in to post questions.</p>}
            </form>
            
            {/* Question Feed */}
            <h2 className="text-2xl font-bold text-white mb-6 border-b border-gray-700 pb-2">Recent Questions & Verified Answers</h2>
            <div className="space-y-8">
                {questions.map((q) => (
                    <div key={q.id} className="p-5 bg-gray-800/80 rounded-xl shadow-xl border border-gray-700/50">
                        <p className="text-lg font-medium text-blue-300 mb-2">{q.question_text}</p>
                        <p className="text-xs text-gray-500 mb-3">
                            Asked by {q.asked_by_username} on {new Date(q.timestamp.seconds * 1000).toLocaleDateString()}
                        </p>
                        
                        {q.answers && q.answers.length > 0 ? (
                            <div className="space-y-3">
                                {q.answers.map(answer => (
                                    <DoctorAnswerCard 
                                        key={answer.id} 
                                        questionId={q.id} 
                                        answer={answer} 
                                    />
                                ))}
                            </div>
                        ) : (
                            <p className="text-sm text-amber-500 italic mt-3">No verified answers yet.</p>
                        )}

                        {/* Doctor Answer Form (Conditional) */}
                        {currentUser && currentUser.isDoctorVerified && (
                            <form onSubmit={(e) => {
                                e.preventDefault();
                                const answerText = e.target.elements.answer.value;
                                handleDoctorAnswer(q.id, answerText);
                                e.target.elements.answer.value = '';
                            }} className="mt-4 border-t pt-3 border-gray-700">
                                <textarea name="answer" placeholder="Your verified answer..." className="w-full h-16 p-2 text-sm bg-gray-900 border border-gray-600 rounded-lg resize-none" required />
                                <button type="submit" className="mt-2 text-xs bg-blue-600 hover:bg-blue-700 py-1 px-3 rounded-md text-white">
                                    Submit Answer
                                </button>
                            </form>
                        )}

                    </div>
                ))}
            </div>
        </div>
    );
};


// --- UPDATED SubmitClaimPage (Now Runs Verification) ---
const SubmitClaimPage = () => {
    const [loading, setLoading] = useState(false);
    const [verificationResult, setVerificationResult] = useState(null); // Stores the final score data
    const [uploadedFile, setUploadedFile] = useState(null); 
    const [fileName, setFileName] = useState(''); 
    const [apiError, setApiError] = useState('');

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setFileName(file.name);
            const reader = new FileReader();
            reader.onloadend = () => {
                setUploadedFile(reader.result); // Base64 string (data:mime/type;base64,...)
            };
            reader.readAsDataURL(file);
        } else {
            setUploadedFile(null);
            setFileName('');
        }
    };

    const handleCloseModal = () => {
        setVerificationResult(null);
        setApiError('');
    };

    const handleSubmit = async (e) => { 
        e.preventDefault(); 
        setLoading(true);
        setVerificationResult(null);
        setApiError('');

        const formElements = e.target.elements;
        const claimText = formElements['claim-text'].value;
        const mediaData = uploadedFile;

        let endpoint = 'http://127.0.0.1:5000/medverify/check'; // Use the main check endpoint
        let payload = {};

        if (mediaData) {
            // If media is uploaded, use the special multimodal verification endpoint
            endpoint = 'http://127.0.0.1:5000/medverify/media_check'; // You will need to create this route in app.py
            // Extract the actual base64 data and mime type from the data URL
            const [metadata, base64Data] = mediaData.split(',');
            const mimeTypeMatch = metadata.match(/data:(.*);base64/);
            const mimeType = mimeTypeMatch ? mimeTypeMatch[1] : 'application/octet-stream';

            payload = {
                media_data: base64Data, // Sending only the base64 part
                media_mime_type: mimeType, // Sending the mime type
                user_claim: claimText // Send both the media and the text claim (for context)
            };
        } else if (claimText) {
            // Use the standard text check endpoint
            payload = { input: claimText };
        } else {
            setApiError("Please enter a claim or upload media.");
            setLoading(false);
            return;
        }

        try {
            const response = await axios.post(endpoint, payload);
            setVerificationResult(response.data);
        } catch (error) {
            console.error('API Error during verification:', error);
            setApiError('Verification failed. Check the server console for details.');
        } finally {
            setLoading(false);
        }
    };
    
    // RENDER LOGIC FOR MODAL (Report Card)
    const renderModal = () => {
        if (!verificationResult) return null;

        return (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm transition-opacity">
                <div className="bg-gray-900 rounded-xl shadow-2xl p-8 max-w-2xl w-full border border-blue-400/20">
                    <div className="flex justify-end">
                        <button onClick={handleCloseModal} className="text-gray-400 hover:text-white">&times;</button>
                    </div>
                    <ReportCard data={verificationResult} />
                </div>
            </div>
        );
    };


    return ( 
        <div className="w-full max-w-2xl mx-auto">
            <h1 className="text-4xl font-bold text-center mb-8">Quick Claim Verification</h1>
            <form onSubmit={handleSubmit} className="bg-gray-800/50 p-8 rounded-xl shadow-2xl border border-blue-400/20 space-y-6">
                
                {/* News Claim - REQUIRED for all submissions */}
                <div>
                    <label className="block text-gray-300 mb-2 font-semibold" htmlFor="claim-text">News Claim (Required)</label>
                    <textarea name="claim-text" id="claim-text" placeholder="e.g., 'Sugarcane is good for health.'" required={!uploadedFile} className="w-full h-32 p-4 text-base bg-gray-900 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none resize-none transition duration-300 placeholder:text-gray-500"/>
                    <p className="text-xs text-gray-500 mt-2">If you upload media, the AI will prioritize the claim it extracts from the media.</p>
                </div>

                {/* The following fields are now OPTIONAL and ignored by the AI pipeline */}
                <div className='opacity-40 pointer-events-none'>
                    <h3 className='text-sm text-gray-400 mb-2'>--- Optional Context for Manual Review (Ignored by AI) ---</h3>
                    <div>
                        <label className="block text-gray-300 mb-2 font-semibold" htmlFor="claim-reasoning">Your Reasoning</label>
                        <textarea name="claim-reasoning" id="claim-reasoning" placeholder="Why do you think this claim is true or false?" className="w-full h-24 p-4 text-base bg-gray-900 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none resize-none transition duration-300 placeholder:text-gray-500"/>
                    </div>
                    <div>
                        <label className="block text-gray-300 mb-2 font-semibold">Your Verdict</label>
                        <div className="flex gap-4">
                            <label className="flex items-center gap-2 text-gray-300"><input type="radio" name="verdict" value="Correct" className="form-radio h-5 w-5 text-blue-600 bg-gray-700 border-gray-600"/> Correct</label>
                            <label className="flex items-center gap-2 text-gray-300"><input type="radio" name="verdict" value="Incorrect" className="form-radio h-5 w-5 text-blue-600 bg-gray-700 border-gray-600"/> Incorrect</label>
                        </div>
                    </div>
                    <div>
                        <label className="block text-gray-300 mb-2 font-semibold" htmlFor="claim-sources">Sources (Links, etc.)</label>
                        <textarea name="claim-sources" id="claim-sources" placeholder="e.g., https://www.timesofindia.com/..." className="w-full h-24 p-4 text-base bg-gray-900 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none resize-none transition duration-300 placeholder:text-gray-500"/>
                    </div>
                </div>

                {/* FILE INPUT - Critical for AI Check */}
                <div>
                    <label className="block text-gray-300 mb-2 font-semibold" htmlFor="claim-image">Upload Image/PDF (Optional)</label>
                    <input 
                        type="file" 
                        id="claim-image" 
                        onChange={handleFileChange} 
                        accept="image/*,application/pdf"
                        className="w-full text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-500/10 file:text-blue-300 hover:file:bg-blue-500/20"
                    />
                    {fileName && (
                        <p className="text-xs text-gray-500 mt-2">File loaded: **{fileName}**</p>
                    )}
                </div>

                <button type="submit" disabled={loading} className="w-full mt-6 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600/50 disabled:cursor-not-allowed text-white font-bold py-4 text-lg rounded-lg transition-all duration-300">
                    {loading ? 'Analyzing Media & Claim...' : 'Verify Claim Instantly'}
                </button>
                {apiError && <p className="text-red-400 mt-4 text-center bg-red-900/50 p-3 rounded-lg">{apiError}</p>}
            </form>
            {renderModal()}
        </div>
    );
};

// --- ProfilePage component (remains unchanged) ---
const ProfilePage = ({ user, onLogout }) => ( <div className="text-center max-w-md mx-auto"><h1 className="text-4xl font-bold mb-8">Profile</h1><div className="bg-gray-800/50 p-8 rounded-xl border border-white/10 text-left space-y-6"><div><p className="text-base text-gray-400 mb-1">Username</p><p className="text-3xl font-semibold text-white">{user ? user.username : 'Loading...'}</p></div><div><p className="text-base text-gray-400 mb-1">Email</p><p className="text-xl text-blue-300 break-all">{user ? user.email : 'Loading...'}</p></div></div><button onClick={onLogout} className="w-full mt-8 bg-red-600 hover:bg-red-700 text-white font-bold py-4 text-lg rounded-lg transition-all duration-300">Logout</button></div> );

// --- App Layout with Navigation ---
const AppLayout = ({ activePage, setPage, user, onLogout }) => {
    const navButtonStyles = "px-6 py-3 rounded-lg text-lg font-semibold transition-colors duration-300";
    const activeNavStyles = "bg-blue-600 text-white";
    const inactiveNavStyles = "bg-transparent hover:bg-gray-800/50 text-gray-300";
    const renderActivePage = () => {
        switch (activePage) {
            case 'history': // Now redirects to AskDoctorPage for Q&A feature
            case 'qa': return <AskDoctorPage currentUser={user} />; 
            case 'submit': return <SubmitClaimPage />;
            case 'profile': return <ProfilePage user={user} onLogout={onLogout} />;
            case 'dashboard': default: return <DetectorPage />;
        }
    };
    return (
        <div className="w-full min-h-screen flex flex-col items-center animate-text-fade-in p-8">
            <nav className="w-full max-w-7xl flex items-center justify-between mb-10">
                <button onClick={() => setPage(activePage === 'dashboard' ? 'landing' : 'dashboard')} className={`${inactiveNavStyles} ${navButtonStyles} flex items-center gap-2`}>
                    <ArrowLeftIcon /> Back
                </button>
                <div className="flex items-center gap-4">
                    <button onClick={() => setPage('dashboard')} className={`${navButtonStyles} ${activePage === 'dashboard' ? activeNavStyles : inactiveNavStyles}`}>Dashboard</button>
                    <button onClick={() => setPage('qa')} className={`${navButtonStyles} ${activePage === 'qa' ? activeNavStyles : inactiveNavStyles}`}>Ask a Doctor</button>
                    <button onClick={() => setPage('submit')} className={`${navButtonStyles} ${activePage === 'submit' ? activeNavStyles : inactiveNavStyles}`}>Submit Claim</button>
                    <button onClick={() => setPage('profile')} className={`${navButtonStyles} ${activePage === 'profile' ? activeNavStyles : inactiveNavStyles}`}>Profile</button>
                </div>
            </nav>
            <div className="flex-grow w-full flex items-center justify-center">
                {renderActivePage()}
            </div>
            <footer className="text-center text-gray-600 pt-12"><p></p></footer>
        </div>
    );
};


// --- DETECTOR TOOL (Dashboard) ---
const DetectorPage = () => {
    const [input, setInput] = useState(''); const [loading, setLoading] = useState(false); const [result, setResult] = useState(null); const [error, setError] = useState(''); const [analysisStatus, setAnalysisStatus] = useState(-1); const [isFinishing, setIsFinishing] = useState(false); const exampleQueries = [ "Does drinking lemon water cure cancer?", "The MMR vaccine causes autism.", "https://www.who.int/news-room/fact-sheets/detail/influenza-(seasonal)" ]; const handleExampleClick = (query) => { setInput(query); handleSubmit(null, query); }; const handleSubmit = async (e, query = input) => { if (e) e.preventDefault(); if (!query) { setError('Please enter a URL or text to verify.'); return; } setLoading(true); setResult(null); setError(''); setAnalysisStatus(0); setIsFinishing(false); const stageDuration = 1500; setTimeout(() => setAnalysisStatus(1), stageDuration); setTimeout(() => setAnalysisStatus(2), stageDuration * 2); try { const response = await axios.post('http://127.0.0.1:5000/medverify/check', { input: query }); setAnalysisStatus(3); setIsFinishing(true); setTimeout(() => { setResult(response.data); setLoading(false); }, 1600); } catch (err) { console.error("API Error:", err); setError('Failed to connect to the backend. Is the server running?'); setLoading(false); setAnalysisStatus(-1); } };
    return (
        <>
            <div className={`transition-all duration-500 ${loading ? 'opacity-50 blur-sm' : 'opacity-100 blur-0'}`}>
                <div className="container mx-auto max-w-4xl p-4 sm:p-8 flex flex-col items-center">
                    <header className="text-center mb-10"><h1 className="text-5xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-teal-300">Med-Verify</h1><p className="text-gray-400 mt-2 text-lg">Your AI-Powered Medical Misinformation Detector</p></header>
                    <main className="w-full">
                        <form onSubmit={handleSubmit} className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-xl shadow-2xl border border-blue-400/20 ring-1 ring-inset ring-white/10">
                            <textarea value={input} onChange={(e) => setInput(e.target.value)} placeholder="Enter an article URL or paste a medical claim..." className="w-full h-48 p-5 text-lg bg-gray-900 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none resize-none transition duration-300 placeholder:text-gray-500"/>
                            <button type="submit" disabled={loading} className="w-full mt-6 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600/50 disabled:cursor-not-allowed text-white font-bold py-5 text-xl rounded-lg transition-all duration-300 ease-in-out transform hover:scale-[1.02] active:scale-100">{loading ? 'Analyzing...' : 'Verify Claim'}</button>
                        </form>
                        <div className="text-center text-gray-500 mt-6"><p>Or try an example:</p><div className="flex flex-wrap justify-center gap-3 mt-3">{exampleQueries.map(q => (<button key={q} onClick={() => handleExampleClick(q)} className="bg-gray-700/50 hover:bg-gray-700 text-gray-300 text-base px-5 py-2 rounded-full transition">"{q.substring(0, 30)}..."</button>))}</div></div>
                        {error && <p className="text-red-400 mt-4 text-center bg-red-900/50 p-3 rounded-lg">{error}</p>}{result && <ReportCard data={result} />}
                    </main>
                </div>
            </div>
            <div className={`fixed inset-0 z-50 flex items-center justify-center transition-opacity duration-500 ${loading ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>{loading && <CircularProgress status={analysisStatus} isFinishing={isFinishing} />}</div>
        </>
    );
};


// --- App Router ---
function App() {
    const [page, setPage] = useState('landing');
    const [currentUser, setCurrentUser] = useState(null);
    
    // Handle authentication state change (now simplified and local)
    useEffect(() => {
        // Simulates basic user login state needed for Ask a Doctor access checks
        // No heavy Firebase listeners are used here.
        if (currentUser) return;

        // Default to a logged-in Guest state for demo purposes if no user is set
        setCurrentUser({
            uid: 'demo-guest',
            username: 'Guest',
            email: 'guest@demo.com',
            isDoctor: false, 
            isDoctorVerified: false 
        });

    }, [currentUser]);


    const handleLogin = (userData) => { 
        // This is called from LoginPage after a successful simulated login
        setCurrentUser(userData); 
        setPage('dashboard'); 
    };
    const handleLogout = () => { 
        setCurrentUser(null); 
        setPage('landing'); 
    };
    const renderPage = () => {
        switch (page) {
            case 'login': return <LoginPage onLogin={handleLogin} />;
            case 'landing': return <LandingPage onGetStarted={() => setPage('login')} />;
            default: return <AppLayout activePage={page} setPage={setPage} user={currentUser} onLogout={handleLogout} />;
        }
    };
    return (<div className="min-h-screen bg-gray-900 text-white font-sans selection:bg-blue-500/30 overflow-x-hidden">
        {renderPage()}
    </div>);
}

export default App;

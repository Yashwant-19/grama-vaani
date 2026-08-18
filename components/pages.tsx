import React, { useState, useMemo } from 'react';
import type { Issue, Scheme, DiscussionPost, Notice, VillageStats, QuizQuestion, ShikshaPost, GyanGangaResource } from '../types';
import { Page, IssueCategory, IssueStatus, IssuePriority } from '../types';
import { getSchemeSuggestion } from '../services/suggestionService';
import { Card, Button, StatusBadge } from './shared';
import {
  ElectricityIcon, WaterIcon, HospitalIcon, SchoolIcon, RoadsIcon, OtherIcon,
  BookOpenIcon, VideoCameraIcon, DesktopComputerIcon,
  MOCK_SCHEMES, MOCK_POSTS, MOCK_NOTICES, MOCK_VILLAGES, MOCK_QUIZ_QUESTIONS, MOCK_SHIKSHA_POSTS, MOCK_GYAN_GANGA_RESOURCES
} from '../constants';

const categoryIcons: Record<IssueCategory, React.ReactElement> = {
    [IssueCategory.ELECTRICITY]: <ElectricityIcon className="w-6 h-6 text-yellow-500" />,
    [IssueCategory.WATER]: <WaterIcon className="w-6 h-6 text-blue-500" />,
    [IssueCategory.HOSPITAL]: <HospitalIcon className="w-6 h-6 text-red-500" />,
    [IssueCategory.SCHOOL]: <SchoolIcon className="w-6 h-6 text-purple-500" />,
    [IssueCategory.ROADS]: <RoadsIcon className="w-6 h-6 text-gray-500" />,
    [IssueCategory.OTHER]: <OtherIcon className="w-6 h-6 text-green-500" />,
};

// Login Page Component
export const LoginPage = ({ onLogin }: { onLogin: () => void }) => {
    const [userId, setUserId] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        // In a real app, you'd have validation and an API call
        if (userId && password) {
            onLogin();
        } else {
            alert('Please enter User ID and Password.');
        }
    };

    return (
        <div className="min-h-screen bg-brand-offwhite flex flex-col items-center justify-center p-4">
             <div className="text-center mb-8">
                <h1 className="flex items-center justify-center space-x-2">
                    <span className="text-5xl font-bold text-brand-green">ग्राम</span>
                    <span className="text-4xl font-semibold text-brand-brown">Vaani</span>
                </h1>
                <p className="text-lg text-gray-600 mt-2">Empowering Rural Communities</p>
            </div>
            <Card className="w-full max-w-sm">
                <h2 className="text-2xl font-bold text-center text-brand-brown mb-6">Login</h2>
                <form onSubmit={handleLogin} className="space-y-6">
                    <div>
                        <label htmlFor="userId" className="block text-sm font-medium text-gray-700">User ID / मोबाइल नंबर</label>
                        <input
                            type="text"
                            id="userId"
                            value={userId}
                            onChange={(e) => setUserId(e.target.value)}
                            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-brand-green focus:border-brand-green sm:text-sm"
                            placeholder="Enter your ID"
                            required
                        />
                    </div>
                    <div>
                        <label htmlFor="password" className="block text-sm font-medium text-gray-700">Password / पासवर्ड</label>
                        <input
                            type="password"
                            id="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-brand-green focus:border-brand-green sm:text-sm"
                            placeholder="Enter your password"
                            required
                        />
                    </div>
                    <Button type="submit" className="w-full">
                        Login
                    </Button>
                </form>
            </Card>
        </div>
    );
};


// Page Components
export const HomePage = ({ onNavigate }: { onNavigate: (page: any) => void }) => (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center bg-cover bg-center rounded-xl p-12 mb-12 shadow-lg" style={{ backgroundImage: "url('https://picsum.photos/1200/400?image=1050')" }}>
            <div className="bg-black bg-opacity-50 rounded-xl p-8">
                <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight">Welcome to Grama Vaani</h1>
                <p className="mt-4 text-xl text-gray-200">Your digital village square for a stronger community.</p>
                <Button className="mt-8 text-lg px-8 py-3" onClick={() => onNavigate('Report Issue')}>Report an Issue</Button>
            </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="text-center">
                <h3 className="text-2xl font-bold text-brand-green mb-2">Report Issues</h3>
                <p className="text-gray-600 mb-4">Quickly report problems like water shortage or power cuts and track their status.</p>
                <Button variant="secondary" onClick={() => onNavigate('Report Issue')}>Get Started</Button>
            </Card>
            <Card className="text-center">
                <h3 className="text-2xl font-bold text-brand-green mb-2">Government Schemes</h3>
                <p className="text-gray-600 mb-4">Find easy-to-understand information about government schemes that can help you.</p>
                <Button variant="secondary" onClick={() => onNavigate('Schemes')}>Explore Schemes</Button>
            </Card>
            <Card className="text-center">
                <h3 className="text-2xl font-bold text-brand-green mb-2">Community Forum</h3>
                <p className="text-gray-600 mb-4">Discuss ideas, share success stories, and solve problems together with your neighbors.</p>
                <Button variant="secondary" onClick={() => onNavigate('Discussion')}>Join Discussion</Button>
            </Card>
        </div>
    </div>
);

export const IssueReporterPage = ({ issues, setIssues }: { issues: Issue[], setIssues: React.Dispatch<React.SetStateAction<Issue[]>> }) => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [category, setCategory] = useState<IssueCategory>(IssueCategory.WATER);
    const [suggestion, setSuggestion] = useState<Scheme | null>(null);

    const handleDescriptionChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        const newDescription = e.target.value;
        setDescription(newDescription);
        const suggestedScheme = getSchemeSuggestion(newDescription, MOCK_SCHEMES);
        setSuggestion(suggestedScheme);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if(!title || !description) {
            alert("Please fill in all fields.");
            return;
        }
        const newIssue: Issue = {
            id: issues.length + 1,
            ticket: `TKT${String(issues.length + 1).padStart(3, '0')}`,
            category,
            title,
            description,
            status: IssueStatus.PENDING,
            priority: IssuePriority.MEDIUM,
            upvotes: 0,
            location: { x: Math.random() * 80 + 10, y: Math.random() * 80 + 10 },
            village: 'Sitapur',
            submittedBy: 'A Villager',
            date: new Date().toISOString().split('T')[0]
        };
        setIssues([newIssue, ...issues]);
        setTitle('');
        setDescription('');
        setSuggestion(null);
    };
    
    const handleUpvote = (id: number) => {
        setIssues(issues.map(issue => issue.id === id ? {...issue, upvotes: issue.upvotes + 1} : issue));
    };

    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-1">
                    <Card>
                        <h2 className="text-2xl font-bold text-brand-brown mb-4">Report a New Issue</h2>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label htmlFor="title" className="block text-sm font-medium text-gray-700">Issue Title</label>
                                <input type="text" id="title" value={title} onChange={(e) => setTitle(e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-brand-green focus:border-brand-green sm:text-sm" />
                            </div>
                            <div>
                                <label htmlFor="category" className="block text-sm font-medium text-gray-700">Category</label>
                                <select id="category" value={category} onChange={(e) => setCategory(e.target.value as IssueCategory)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-brand-green focus:border-brand-green sm:text-sm">
                                    {Object.values(IssueCategory).map(cat => <option key={cat} value={cat}>{cat}</option>)}
                                </select>
                            </div>
                            <div>
                                <label htmlFor="description" className="block text-sm font-medium text-gray-700">Description</label>
                                <textarea id="description" value={description} onChange={handleDescriptionChange} rows={4} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-brand-green focus:border-brand-green sm:text-sm"></textarea>
                            </div>
                            {suggestion && (
                                <div className="bg-yellow-100 border-l-4 border-brand-yellow text-yellow-700 p-4" role="alert">
                                    <p className="font-bold">Suggested Scheme</p>
                                    <p>Your issue might be related to the <span className="font-semibold">{suggestion.title}</span>. Check it out!</p>
                                </div>
                            )}
                            <Button type="submit" className="w-full">Submit Issue</Button>
                        </form>
                    </Card>
                </div>
                <div className="lg:col-span-2">
                    <h2 className="text-2xl font-bold text-brand-brown mb-4">Community Issues</h2>
                    <div className="space-y-4">
                        {issues.map(issue => (
                            <Card key={issue.id}>
                                <div className="flex flex-col sm:flex-row justify-between sm:items-start">
                                    <div className="flex-1">
                                      <div className="flex items-center mb-2">
                                        <div className="mr-3">{categoryIcons[issue.category]}</div>
                                        <h3 className="text-lg font-bold text-gray-800">{issue.title}</h3>
                                      </div>
                                      <p className="text-sm text-gray-500 mb-2">Ticket: {issue.ticket} | Village: {issue.village}</p>
                                      <p className="text-gray-600 mb-3">{issue.description}</p>
                                      <StatusBadge status={issue.status} />
                                    </div>
                                    <div className="mt-4 sm:mt-0 sm:ml-4 flex flex-col items-center justify-center">
                                      <Button variant="ghost" onClick={() => handleUpvote(issue.id)}>
                                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" /></svg>
                                      </Button>
                                      <span className="text-xl font-bold text-brand-green">{issue.upvotes}</span>
                                      <span className="text-xs text-gray-500">Upvotes</span>
                                    </div>
                                </div>
                            </Card>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export const SchemesHubPage = () => {
    const [selectedScheme, setSelectedScheme] = useState<Scheme | null>(null);

    const handlePlayAudio = (text: string) => {
        if ('speechSynthesis' in window) {
            const utterance = new SpeechSynthesisUtterance(text);
            utterance.lang = 'hi-IN'; // Set language for better pronunciation if available
            window.speechSynthesis.speak(utterance);
        } else {
            alert('Sorry, your browser does not support text-to-speech.');
        }
    };

    return (
        <>
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <h1 className="text-3xl font-bold text-center text-brand-brown mb-8">Government Schemes Hub</h1>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {MOCK_SCHEMES.map(scheme => (
                        <Card key={scheme.id} className="flex flex-col">
                            <div className="flex items-center mb-4">
                                {scheme.icon}
                                <h2 className="text-2xl font-bold text-brand-green ml-3">{scheme.title}</h2>
                            </div>
                            <p className="text-gray-700 flex-grow">{scheme.description}</p>
                            <div className="mt-4 flex items-center justify-between">
                                <Button
                                    variant="secondary"
                                    onClick={() => setSelectedScheme(scheme)}
                                >
                                    Learn More
                                </Button>
                                <Button
                                    variant="ghost"
                                    className="flex items-center space-x-2"
                                    onClick={() => handlePlayAudio(`${scheme.title}. ${scheme.description}`)}
                                >
                                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z"></path></svg>
                                    <span>Listen</span>
                                </Button>
                            </div>
                        </Card>
                    ))}
                </div>
            </div>

            {selectedScheme && (
                <div 
                    className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
                    onClick={() => setSelectedScheme(null)}
                    aria-modal="true"
                    role="dialog"
                >
                    <div 
                        className="bg-white rounded-lg shadow-xl w-full max-w-3xl max-h-[90vh] overflow-y-auto p-6 md:p-8"
                        onClick={(e) => e.stopPropagation()} // Prevent closing modal when clicking inside
                    >
                        <div className="flex justify-between items-start mb-6 border-b pb-4">
                            <div className="flex items-center space-x-3">
                                {selectedScheme.icon}
                                <h2 className="text-3xl font-bold text-brand-green">{selectedScheme.title}</h2>
                            </div>
                            <button 
                                onClick={() => setSelectedScheme(null)} 
                                className="text-gray-500 hover:text-gray-800 transition-colors"
                                aria-label="Close modal"
                            >
                                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                            </button>
                        </div>
                        
                        <div className="space-y-8">
                            <section>
                                <h3 className="text-xl font-bold text-brand-brown mb-3 border-b border-gray-100 pb-2">About the Scheme</h3>
                                <p className="text-gray-700 leading-relaxed">{selectedScheme.about || selectedScheme.details}</p>
                            </section>

                            {selectedScheme.benefits && selectedScheme.benefits.length > 0 && (
                                <section>
                                    <h3 className="text-xl font-bold text-brand-brown mb-3 border-b border-gray-100 pb-2">Benefits</h3>
                                    <ul className="space-y-2">
                                        {selectedScheme.benefits.map((benefit, idx) => (
                                            <li key={idx} className="flex items-start">
                                                <svg className="w-5 h-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                                                <span className="text-gray-700">{benefit}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </section>
                            )}

                            {selectedScheme.eligibility && selectedScheme.eligibility.length > 0 && (
                                <section>
                                    <h3 className="text-xl font-bold text-brand-brown mb-3 border-b border-gray-100 pb-2">Eligibility Criteria</h3>
                                    <ul className="space-y-2">
                                        {selectedScheme.eligibility.map((criterion, idx) => (
                                            <li key={idx} className="flex items-start">
                                                <svg className="w-5 h-5 text-brand-green mr-2 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                                                <span className="text-gray-700">{criterion}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </section>
                            )}

                            {selectedScheme.documents && (selectedScheme.documents.mandatory.length > 0 || (selectedScheme.documents.optional && selectedScheme.documents.optional.length > 0)) && (
                                <section>
                                    <h3 className="text-xl font-bold text-brand-brown mb-3 border-b border-gray-100 pb-2">Required Documents</h3>
                                    
                                    {selectedScheme.documents.mandatory.length > 0 && (
                                        <div className="mb-4">
                                            <h4 className="font-semibold text-gray-800 mb-2">Mandatory:</h4>
                                            <ul className="space-y-2 ml-2">
                                                {selectedScheme.documents.mandatory.map((doc, idx) => (
                                                    <li key={`man-${idx}`} className="flex items-start">
                                                        <svg className="w-5 h-5 text-blue-500 mr-2 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path></svg>
                                                        <span className="text-gray-700">{doc}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}
                                    
                                    {selectedScheme.documents.optional && selectedScheme.documents.optional.length > 0 && (
                                        <div>
                                            <h4 className="font-semibold text-gray-800 mb-2">If Applicable:</h4>
                                            <ul className="space-y-2 ml-2">
                                                {selectedScheme.documents.optional.map((doc, idx) => (
                                                    <li key={`opt-${idx}`} className="flex items-start">
                                                        <span className="w-2 h-2 rounded-full bg-gray-400 mr-3 mt-2 flex-shrink-0"></span>
                                                        <span className="text-gray-700">{doc}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}
                                </section>
                            )}

                            {selectedScheme.applicationProcess && selectedScheme.applicationProcess.length > 0 && (
                                <section>
                                    <h3 className="text-xl font-bold text-brand-brown mb-3 border-b border-gray-100 pb-2">How to Apply</h3>
                                    <ol className="list-decimal list-inside space-y-2 text-gray-700">
                                        {selectedScheme.applicationProcess.map((step, idx) => (
                                            <li key={idx} className="pl-2 leading-relaxed">
                                                {step}
                                            </li>
                                        ))}
                                    </ol>
                                </section>
                            )}

                            {selectedScheme.currentStatus && (
                                <section>
                                    <h3 className="text-xl font-bold text-brand-brown mb-3 border-b border-gray-100 pb-2">Current Status</h3>
                                    <div className="bg-yellow-50 border-l-4 border-brand-yellow p-4 rounded-r-lg">
                                        <p className="text-gray-800 font-medium">{selectedScheme.currentStatus}</p>
                                    </div>
                                </section>
                            )}

                            <section className="pt-6 border-t border-gray-200 text-center sm:text-left">
                                {selectedScheme.url ? (
                                    <a 
                                        href={selectedScheme.url} 
                                        target="_blank" 
                                        rel="noopener noreferrer"
                                        className="inline-block w-full sm:w-auto"
                                    >
                                        <Button className="w-full sm:w-auto text-lg px-8 py-3 flex justify-center items-center">
                                            Visit Official Website
                                            <svg className="w-5 h-5 ml-2 inline-block" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                                        </Button>
                                    </a>
                                ) : (
                                    <Button className="w-full sm:w-auto text-lg px-8 py-3 flex justify-center items-center opacity-50 cursor-not-allowed" disabled>
                                        Official Website Unavailable
                                    </Button>
                                )}
                            </section>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export const EShikshaPage = () => {
    // State for Quiz
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
    const [quizFinished, setQuizFinished] = useState(false);
    const [score, setScore] = useState(0);
    const [isEvaluated, setIsEvaluated] = useState(false);

    // State for Shiksha Manch
    const [shikshaPosts] = useState<ShikshaPost[]>(MOCK_SHIKSHA_POSTS);

    const handleAnswerSelect = (option: string) => {
        if (isEvaluated) return;

        setSelectedAnswer(option);
        setIsEvaluated(true);
        
        if (option === MOCK_QUIZ_QUESTIONS[currentQuestionIndex].correctAnswer) {
            setScore(prev => prev + 1);
        }
    };

    const handleNextQuestion = () => {
        if (currentQuestionIndex < MOCK_QUIZ_QUESTIONS.length - 1) {
            setCurrentQuestionIndex(currentQuestionIndex + 1);
            setSelectedAnswer(null);
            setIsEvaluated(false);
        } else {
            setQuizFinished(true);
        }
    };

    const restartQuiz = () => {
        setCurrentQuestionIndex(0);
        setSelectedAnswer(null);
        setQuizFinished(false);
        setScore(0);
        setIsEvaluated(false);
    };


    const currentQuizQuestion = MOCK_QUIZ_QUESTIONS[currentQuestionIndex];
    const totalQuestions = MOCK_QUIZ_QUESTIONS.length;
    const percentage = Math.round((score / totalQuestions) * 100);
    
    let resultMessage = "";
    if (percentage >= 80) resultMessage = "Excellent!";
    else if (percentage >= 60) resultMessage = "Good Job!";
    else if (percentage >= 40) resultMessage = "Keep Practicing!";
    else resultMessage = "Keep Learning!";

    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-bold text-gray-800">E-Shiksha: Learn & Grow</h1>
                <p className="mt-2 text-lg text-gray-600">Knowledge is power. Empowering our future generations.</p>
            </div>

            <section id="gyan-ganga" className="mb-16">
                <h2 className="text-3xl font-bold text-brand-green mb-8">Gyan Ganga - Educational Resources</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {MOCK_GYAN_GANGA_RESOURCES.map(resource => (
                        <Card key={resource.id} className="flex flex-col items-center text-center p-8">
                            {resource.icon === 'BookOpenIcon' && <BookOpenIcon className="w-12 h-12 text-blue-500 mb-4" />}
                            {resource.icon === 'VideoCameraIcon' && <VideoCameraIcon className="w-12 h-12 text-green-500 mb-4" />}
                            {resource.icon === 'DesktopComputerIcon' && <DesktopComputerIcon className="w-12 h-12 text-red-500 mb-4" />}
                            <h3 className="text-xl font-bold text-brand-brown mb-2">{resource.title}</h3>
                            <p className="text-gray-600 flex-grow mb-4">{resource.description}</p>
                            {resource.url ? (
                                <a href={resource.url} target="_blank" rel="noopener noreferrer" className="w-full mt-auto block">
                                    <Button variant="secondary" className="w-full">Visit Resource</Button>
                                </a>
                            ) : (
                                <Button variant="secondary" className="w-full mt-auto" disabled>Resource Unavailable</Button>
                            )}
                        </Card>
                    ))}
                </div>
            </section>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                <section id="daily-quiz">
                    <h2 className="text-3xl font-bold text-brand-green mb-8">Aaj Ka Sawal - Daily Quiz</h2>
                    <Card>
                        {!quizFinished ? (
                        <>
                            <div className="flex justify-between items-center mb-4">
                                <span className="text-sm font-semibold text-gray-500">Question {currentQuestionIndex + 1} of {totalQuestions}</span>
                                <span className="text-sm font-semibold text-brand-green">Score: {score}</span>
                            </div>
                            <h3 className="text-lg font-semibold text-gray-800 mb-4">{currentQuizQuestion.question}</h3>
                            <div className="space-y-3">
                                {currentQuizQuestion.options.map(option => {
                                    let btnClass = 'bg-white border-gray-300 hover:border-brand-yellow hover:bg-yellow-50 text-gray-800';
                                    
                                    if (isEvaluated) {
                                        if (option === currentQuizQuestion.correctAnswer) {
                                            btnClass = 'bg-green-100 border-green-500 text-green-800 font-semibold';
                                        } else if (option === selectedAnswer) {
                                            btnClass = 'bg-red-100 border-red-500 text-red-800 font-semibold';
                                        } else {
                                            btnClass = 'bg-white border-gray-300 text-gray-500 opacity-60';
                                        }
                                    } else if (selectedAnswer === option) {
                                        btnClass = 'bg-brand-yellow border-brand-brown font-semibold';
                                    }

                                    return (
                                        <button 
                                            key={option} 
                                            onClick={() => handleAnswerSelect(option)}
                                            disabled={isEvaluated}
                                            className={`block w-full text-left p-3 rounded-lg border-2 transition-all duration-200 ${btnClass} ${isEvaluated ? 'cursor-default' : 'cursor-pointer'}`}
                                        >
                                            <div className="flex justify-between items-center">
                                                <span>{option}</span>
                                                {isEvaluated && option === currentQuizQuestion.correctAnswer && (
                                                    <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                                                )}
                                                {isEvaluated && option === selectedAnswer && option !== currentQuizQuestion.correctAnswer && (
                                                    <svg className="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                                                )}
                                            </div>
                                        </button>
                                    );
                                })}
                            </div>
                            
                            {isEvaluated && (
                                <div className="mt-6 flex flex-col items-center">
                                    <p className={`text-lg font-bold mb-4 ${selectedAnswer === currentQuizQuestion.correctAnswer ? 'text-green-600' : 'text-red-600'}`}>
                                        {selectedAnswer === currentQuizQuestion.correctAnswer ? 'Correct!' : 'Incorrect!'}
                                    </p>
                                    <Button onClick={handleNextQuestion} className="w-full sm:w-auto px-8">
                                        {currentQuestionIndex < totalQuestions - 1 ? 'Next Question' : 'Finish Quiz'}
                                    </Button>
                                </div>
                            )}
                        </>
                        ) : (
                            <div className="text-center">
                                <h3 className="text-2xl font-bold text-brand-green mb-2">Quiz Completed!</h3>
                                <p className="text-xl font-semibold text-brand-brown mb-6">{resultMessage}</p>
                                
                                <div className="bg-gray-50 rounded-lg p-6 max-w-sm mx-auto mb-6 border border-gray-200">
                                    <div className="text-4xl font-bold text-brand-green mb-2">{score} / {totalQuestions} Correct</div>
                                    <div className="text-xl font-semibold text-gray-600 mb-6">{percentage}%</div>
                                    
                                    <div className="space-y-2 text-left">
                                        <div className="flex justify-between border-b pb-2">
                                            <span className="text-gray-600">Correct:</span>
                                            <span className="font-semibold text-green-600">{score}</span>
                                        </div>
                                        <div className="flex justify-between pt-2">
                                            <span className="text-gray-600">Incorrect:</span>
                                            <span className="font-semibold text-red-600">{totalQuestions - score}</span>
                                        </div>
                                    </div>
                                </div>
                                <Button onClick={restartQuiz} className="mt-2">Retake Quiz</Button>
                            </div>
                        )}
                    </Card>
                </section>

                <section id="student-qna">
                    <h2 className="text-3xl font-bold text-brand-green mb-8">Shiksha Manch - Student Q&A</h2>
                    <div className="space-y-6">
                        {shikshaPosts.map(post => (
                            <Card key={post.id}>
                                <div className="flex items-start space-x-4">
                                    <img className="w-12 h-12 rounded-full flex-shrink-0" src={post.avatar} alt={post.author} />
                                    <div className="flex-1">
                                        <div className="flex justify-between items-center">
                                            <p className="font-bold text-gray-800">{post.author}</p>
                                            {post.tag && <span className="text-xs font-semibold bg-purple-100 text-purple-800 px-2 py-1 rounded-full">{post.tag}</span>}
                                        </div>
                                        <p className="mt-2 text-gray-700">{post.question}</p>
                                    </div>
                                </div>
                                {post.answers.map((answer, index) => (
                                    <div key={index} className="flex items-start space-x-3 bg-gray-50 p-3 rounded-lg mt-4 ml-8">
                                        <img className="w-10 h-10 rounded-full flex-shrink-0" src={answer.avatar} alt={answer.author} />
                                        <div>
                                            <p className="font-semibold text-sm text-gray-700">{answer.author}</p>
                                            <p className="text-sm text-gray-600 mt-1">{answer.content}</p>
                                        </div>
                                    </div>
                                ))}
                            </Card>
                        ))}
                    </div>
                </section>
            </div>
        </div>
    );
};


export const DiscussionBoardPage = () => (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-center text-brand-brown mb-8">Community Discussion Board</h1>
        <div className="max-w-3xl mx-auto space-y-6">
            {MOCK_POSTS.map(post => (
                <Card key={post.id}>
                    <div className="flex items-start space-x-4">
                        <img className="w-12 h-12 rounded-full" src={post.avatar} alt={post.author} />
                        <div className="flex-1">
                            <div className="flex items-center justify-between">
                                <p className="font-bold text-gray-800">{post.author}</p>
                                <p className="text-sm text-gray-500">{post.timestamp}</p>
                            </div>
                            <h3 className="text-lg font-semibold text-brand-green mt-1">{post.title}</h3>
                            <p className="mt-2 text-gray-700">{post.content}</p>
                            <div className="mt-4 space-y-3">
                                {post.replies.map((reply, index) => (
                                    <div key={index} className="flex items-start space-x-3 bg-gray-50 p-3 rounded-lg">
                                        <img className="w-8 h-8 rounded-full" src={reply.avatar} alt={reply.author} />
                                        <div>
                                            <p className="font-semibold text-sm text-gray-700">{reply.author}</p>
                                            <p className="text-sm text-gray-600">{reply.content}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </Card>
            ))}
        </div>
    </div>
);

export const SupportDashboardPage = ({ issues, setIssues }: { issues: Issue[], setIssues: React.Dispatch<React.SetStateAction<Issue[]>> }) => {
    const [filterCategory, setFilterCategory] = useState<IssueCategory | 'ALL'>('ALL');
    const [filterStatus, setFilterStatus] = useState<IssueStatus | 'ALL'>('ALL');
    
    const filteredIssues = useMemo(() => {
        return issues.filter(issue => 
            (filterCategory === 'ALL' || issue.category === filterCategory) &&
            (filterStatus === 'ALL' || issue.status === filterStatus)
        );
    }, [issues, filterCategory, filterStatus]);

    const updateStatus = (id: number, status: IssueStatus) => {
        setIssues(issues.map(issue => issue.id === id ? { ...issue, status } : issue));
    };

    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <h1 className="text-3xl font-bold text-brand-brown mb-6">Support Dashboard</h1>
            <Card className="mb-6">
                <div className="flex flex-col md:flex-row md:items-center space-y-4 md:space-y-0 md:space-x-4">
                    <div className="flex-1">
                        <label htmlFor="filterCategory" className="block text-sm font-medium text-gray-700">Filter by Category</label>
                        <select id="filterCategory" value={filterCategory} onChange={e => setFilterCategory(e.target.value as IssueCategory | 'ALL')} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-brand-green focus:border-brand-green sm:text-sm">
                            <option value="ALL">All Categories</option>
                            {Object.values(IssueCategory).map(cat => <option key={cat} value={cat}>{cat}</option>)}
                        </select>
                    </div>
                    <div className="flex-1">
                        <label htmlFor="filterStatus" className="block text-sm font-medium text-gray-700">Filter by Status</label>
                        <select id="filterStatus" value={filterStatus} onChange={e => setFilterStatus(e.target.value as IssueStatus | 'ALL')} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-brand-green focus:border-brand-green sm:text-sm">
                            <option value="ALL">All Statuses</option>
                            {Object.values(IssueStatus).map(stat => <option key={stat} value={stat}>{stat}</option>)}
                        </select>
                    </div>
                </div>
            </Card>

            <div className="overflow-x-auto">
                <table className="min-w-full bg-white rounded-lg shadow">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Ticket</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Title</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Village</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                        {filteredIssues.map(issue => (
                            <tr key={issue.id}>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{issue.ticket}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{issue.title}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{issue.village}</td>
                                <td className="px-6 py-4 whitespace-nowrap"><StatusBadge status={issue.status} /></td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                    <select 
                                        value={issue.status} 
                                        onChange={e => updateStatus(issue.id, e.target.value as IssueStatus)}
                                        className="border border-gray-300 rounded-md shadow-sm py-1 px-2 focus:outline-none focus:ring-brand-green focus:border-brand-green sm:text-sm"
                                    >
                                        {Object.values(IssueStatus).map(stat => <option key={stat} value={stat}>{stat}</option>)}
                                    </select>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export const InteractiveMapPage = ({ issues }: { issues: Issue[] }) => {
    const [selectedIssueId, setSelectedIssueId] = useState<number | null>(null);

    const selectedIssue = useMemo(() => {
        return issues.find(i => i.id === selectedIssueId) || null;
    }, [issues, selectedIssueId]);

    const issueStatusColors: Record<IssueStatus, string> = {
        [IssueStatus.PENDING]: 'fill-red-500',
        [IssueStatus.IN_PROGRESS]: 'fill-yellow-500',
        [IssueStatus.RESOLVED]: 'fill-green-500',
    };

    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 select-none">
            <h1 className="text-3xl font-bold text-center text-brand-brown mb-8">Interactive Map of Issues</h1>
            <div className="flex flex-col md:flex-row gap-8">
                <div className="w-full md:w-2/3">
                    <Card className="p-2">
                        <div className="relative w-full aspect-[4/3] bg-green-100 rounded-lg overflow-hidden border-2 border-brand-green">
                            <svg viewBox="0 0 100 100" className="w-full h-full select-none" style={{ userSelect: 'none' }}>
                                {/* A generic map shape */}
                                <path d="M10 10 C 20 0, 40 0, 50 10 S 70 20, 80 10 L 90 20 C 100 30, 100 50, 90 60 S 80 80, 90 90 L 80 80 C 70 70, 50 80, 40 90 S 20 100, 10 90 L 0 80 C 0 70, 10 50, 0 40 S 10 20, 10 10" fill="#a7f3d0" stroke="#388E3C" strokeWidth="0.5" />
                                {issues.map(issue => {
                                    const isSelected = selectedIssueId === issue.id;
                                    return (
                                        <circle
                                            key={issue.id}
                                            cx={issue.location.x}
                                            cy={issue.location.y}
                                            r={isSelected ? "3.5" : "2"}
                                            className={`${issueStatusColors[issue.status]} cursor-pointer transition-all duration-200 outline-none`}
                                            stroke={isSelected ? "#1f2937" : "transparent"}
                                            strokeWidth={isSelected ? "0.5" : "0"}
                                            onMouseDown={(e) => {
                                                e.preventDefault();
                                                e.stopPropagation();
                                            }}
                                            onClick={(e) => {
                                                e.preventDefault();
                                                e.stopPropagation();
                                                setSelectedIssueId(issue.id);
                                            }}
                                        />
                                    );
                                })}
                            </svg>
                        </div>
                    </Card>
                </div>
                <div className="w-full md:w-1/3" style={{ userSelect: 'text' }}>
                    <h2 className="text-2xl font-bold text-brand-brown mb-4">Issue Details</h2>
                    {selectedIssue ? (
                        <Card>
                            <h3 className="text-lg font-bold">{selectedIssue.title}</h3>
                            <div className="flex justify-between items-start mt-2">
                                <p className="text-sm text-gray-500 font-medium">{selectedIssue.village} - {selectedIssue.ticket}</p>
                                <StatusBadge status={selectedIssue.status} />
                            </div>
                            <div className="flex items-center gap-2 mt-2">
                                {categoryIcons[selectedIssue.category]}
                                <span className="font-semibold text-gray-700">{selectedIssue.category}</span>
                            </div>
                            <div className="mt-4">
                                <p className="text-sm text-gray-600 mb-2"><strong>Priority:</strong> <span className={`font-semibold ${selectedIssue.priority === IssuePriority.HIGH ? 'text-red-600' : selectedIssue.priority === IssuePriority.MEDIUM ? 'text-yellow-600' : 'text-green-600'}`}>{selectedIssue.priority}</span></p>
                                <p className="text-sm text-gray-600 mb-2"><strong>Reported By:</strong> {selectedIssue.submittedBy}</p>
                                <p className="text-sm text-gray-600 mb-2"><strong>Date:</strong> {selectedIssue.date}</p>
                                <p className="text-sm text-gray-600 mb-2"><strong>Location:</strong> (X: {selectedIssue.location.x.toFixed(2)}, Y: {selectedIssue.location.y.toFixed(2)})</p>
                            </div>
                            <div className="mt-4 bg-gray-50 p-3 rounded-md border">
                                <p className="text-gray-700 text-sm whitespace-pre-wrap">{selectedIssue.description}</p>
                            </div>
                        </Card>
                    ) : (
                        <Card className="text-center text-gray-500">
                            <p>Click on an issue on the map to see details.</p>
                        </Card>
                    )}
                </div>
            </div>
        </div>
    );
};

export const LeaderboardPage = () => (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-center text-brand-brown mb-8">Village Leaderboard</h1>
        <div className="max-w-2xl mx-auto">
            <Card>
                <ul className="divide-y divide-gray-200">
                    {MOCK_VILLAGES.sort((a, b) => a.rank - b.rank).map((village, index) => (
                        <li key={village.id} className="py-4 flex items-center justify-between">
                            <div className="flex items-center">
                                <span className="text-2xl font-bold w-10 text-center">{index === 0 ? '🏆' : index === 1 ? '🥈' : index === 2 ? '🥉' : village.rank}</span>
                                <span className="ml-4 text-xl font-semibold text-brand-brown">{village.name}</span>
                            </div>
                            <div className="text-right">
                                <p className="text-lg font-bold text-brand-green">{village.resolvedIssues} Resolved</p>
                                <p className="text-sm text-red-500">{village.pendingIssues} Pending</p>
                            </div>
                        </li>
                    ))}
                </ul>
            </Card>
        </div>
    </div>
);

export const NoticeboardPage = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState<string>('All');
    const [selectedNotice, setSelectedNotice] = useState<Notice | null>(null);

    const categories = ['All', ...Array.from(new Set(MOCK_NOTICES.map(n => n.category)))];

    const filteredNotices = useMemo(() => {
        return MOCK_NOTICES.filter(notice => {
            const matchesSearch = notice.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                                  notice.content.toLowerCase().includes(searchQuery.toLowerCase());
            const matchesCategory = selectedCategory === 'All' || notice.category === selectedCategory;
            return matchesSearch && matchesCategory;
        }).sort((a, b) => {
            if (a.isImportant && !b.isImportant) return -1;
            if (!a.isImportant && b.isImportant) return 1;
            return new Date(b.date).getTime() - new Date(a.date).getTime();
        });
    }, [searchQuery, selectedCategory]);

    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <h1 className="text-3xl font-bold text-center text-brand-brown mb-8">Digital Noticeboard</h1>
            
            <div className="max-w-4xl mx-auto">
                <div className="bg-white rounded-xl shadow-md p-6 mb-8">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-6">
                        <div className="w-full md:w-1/2">
                            <input
                                type="text"
                                placeholder="Search notices..."
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-green"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>
                        <div className="w-full md:w-1/2 flex gap-2 overflow-x-auto pb-2 md:pb-0">
                            {categories.map(category => (
                                <button
                                    key={category}
                                    onClick={() => setSelectedCategory(category)}
                                    className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${selectedCategory === category ? 'bg-brand-green text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
                                >
                                    {category}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2">
                        {filteredNotices.length > 0 ? (
                            filteredNotices.map(notice => (
                                <div key={notice.id} className={`p-5 rounded-lg border transition-all hover:shadow-md ${notice.isImportant ? 'border-red-300 bg-red-50' : 'border-gray-200 bg-white'}`}>
                                    <div className="flex justify-between items-start mb-2">
                                        <div className="flex items-center gap-3">
                                            {notice.isImportant && <span className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">IMPORTANT</span>}
                                            <span className="text-xs font-medium bg-green-100 text-brand-green px-2 py-1 rounded">{notice.category}</span>
                                        </div>
                                        <span className="text-sm text-gray-500 font-medium">{notice.date}</span>
                                    </div>
                                    <h3 className="text-xl font-bold text-gray-900 mb-2">{notice.title}</h3>
                                    <p className="text-gray-600 line-clamp-2 mb-4">{notice.content}</p>
                                    <div className="flex justify-between items-center">
                                        <span className="text-sm font-medium text-gray-500">By: {notice.authority}</span>
                                        <button 
                                            onClick={() => setSelectedNotice(notice)}
                                            className="text-brand-green font-semibold hover:underline"
                                        >
                                            View Details &rarr;
                                        </button>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="text-center py-12">
                                <p className="text-gray-500 text-lg">No notices found matching your search.</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {selectedNotice && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full p-6 sm:p-8 relative">
                        <button 
                            className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 text-3xl font-bold"
                            onClick={() => setSelectedNotice(null)}
                        >
                            &times;
                        </button>
                        <div className="mb-6">
                            <div className="flex items-center gap-3 mb-4">
                                {selectedNotice.isImportant && <span className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">IMPORTANT</span>}
                                <span className="text-xs font-medium bg-green-100 text-brand-green px-2 py-1 rounded">{selectedNotice.category}</span>
                            </div>
                            <h2 className="text-2xl font-bold text-gray-900">{selectedNotice.title}</h2>
                        </div>
                        <div className="space-y-4 mb-8">
                            <div className="flex flex-col sm:flex-row justify-between text-sm text-gray-600">
                                <div><strong>Date:</strong> {selectedNotice.date}</div>
                                {selectedNotice.time && <div><strong>Time:</strong> {selectedNotice.time}</div>}
                            </div>
                            <div className="text-sm text-gray-600">
                                <strong>Authority:</strong> {selectedNotice.authority}
                            </div>
                            {selectedNotice.location && (
                                <div className="text-sm text-gray-600">
                                    <strong>Location:</strong> {selectedNotice.location}
                                </div>
                            )}
                            <div className="bg-gray-50 p-4 rounded-lg mt-4 border border-gray-100">
                                <p className="text-gray-800 whitespace-pre-wrap">{selectedNotice.content}</p>
                            </div>
                        </div>
                        <div className="flex justify-end gap-4">
                            {selectedNotice.sourceUrl && (
                                <a 
                                    href={selectedNotice.sourceUrl} 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="bg-brand-brown hover:bg-brand-brown/90 text-white font-medium py-2 px-4 rounded-md transition-colors"
                                >
                                    Official Source
                                </a>
                            )}
                            <Button variant="secondary" onClick={() => setSelectedNotice(null)}>Close</Button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};
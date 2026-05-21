import React, { useState, useEffect } from 'react';
import { ThemeToggle } from './components/ThemeToggle';
import { TranslatorCard } from './components/TranslatorCard';
import { HistoryPanel } from './components/HistoryPanel';
import { Sparkles, Globe } from 'lucide-react';

function App() {
    const [history, setHistory] = useState(() => {
        const saved = localStorage.getItem('translationHistory');
        return saved ? JSON.parse(saved) : [];
    });

    useEffect(() => {
        localStorage.setItem('translationHistory', JSON.stringify(history));
    }, [history]);

    const handleAddToHistory = (item) => {
        setHistory(prev => {
            const filtered = prev.filter(h => h.text !== item.text || h.target !== item.target);
            return [item, ...filtered].slice(0, 10); // Keep last 10
        });
    };

    const handleClearHistory = () => {
        setHistory([]);
    };

    const handleLoadItem = (item) => {
        window.dispatchEvent(new CustomEvent('loadTranslation', { detail: item }));
    };

    return (
        <div className="min-h-screen relative overflow-hidden flex flex-col">
            {/* Animated background blobs — light mode */}
            <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
                <div
                    className="absolute top-[-15%] left-[-10%] w-[500px] h-[500px] rounded-full mix-blend-multiply filter blur-[80px] opacity-60 animate-blob
                    bg-indigo-300 dark:bg-indigo-900/50"
                ></div>
                <div
                    className="absolute top-[15%] right-[-8%] w-[450px] h-[450px] rounded-full mix-blend-multiply filter blur-[80px] opacity-60 animate-blob
                    bg-cyan-300 dark:bg-cyan-900/50"
                    style={{ animationDelay: '2s' }}
                ></div>
                <div
                    className="absolute bottom-[-15%] left-[25%] w-[480px] h-[480px] rounded-full mix-blend-multiply filter blur-[80px] opacity-60 animate-blob
                    bg-purple-300 dark:bg-purple-900/50"
                    style={{ animationDelay: '4s' }}
                ></div>
                <div
                    className="absolute top-[50%] right-[20%] w-[350px] h-[350px] rounded-full mix-blend-multiply filter blur-[100px] opacity-40 animate-blob
                    bg-pink-200 dark:bg-pink-900/30"
                    style={{ animationDelay: '6s' }}
                ></div>
            </div>

            <ThemeToggle />

            <main className="flex-1 container mx-auto px-4 py-14 md:py-20 relative z-10">
                {/* Hero Section */}
                <div className="text-center mb-12 animate-slide-up">
                    {/* Badge */}
                    <div className="inline-flex items-center justify-center gap-2 px-5 py-2 mb-6 rounded-full glass-panel text-sm font-semibold tracking-wide
                        text-indigo-600 dark:text-indigo-300 border border-indigo-200/50 dark:border-indigo-500/20">
                        <Sparkles className="w-4 h-4" />
                        <span>AI-Powered Translation</span>
                    </div>

                    {/* Title */}
                    <h1 className="text-5xl md:text-6xl lg:text-7xl font-black tracking-tight leading-tight">
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-500 to-cyan-500 dark:from-indigo-400 dark:via-purple-400 dark:to-cyan-300">
                            Global
                        </span>
                        <br className="md:hidden" />
                        <span className="text-slate-800 dark:text-white"> Communicator</span>
                    </h1>

                    {/* Subtitle */}
                    <p className="mt-5 text-slate-500 dark:text-slate-400 max-w-2xl mx-auto text-lg md:text-xl leading-relaxed font-medium">
                        Break language barriers instantly with state-of-the-art neural translation.
                    </p>

                    {/* Stats row */}
                    <div className="mt-8 flex items-center justify-center gap-6 md:gap-10 text-sm text-slate-500 dark:text-slate-400">
                        <div className="flex items-center gap-2">
                            <Globe className="w-4 h-4 text-indigo-500 dark:text-indigo-400" />
                            <span className="font-semibold">100+ Languages</span>
                        </div>
                        <div className="w-1 h-1 rounded-full bg-slate-300 dark:bg-slate-600"></div>
                        <div className="flex items-center gap-2">
                            <Sparkles className="w-4 h-4 text-purple-500 dark:text-purple-400" />
                            <span className="font-semibold">Instant Results</span>
                        </div>
                    </div>
                </div>

                <TranslatorCard onAddToHistory={handleAddToHistory} />

                <HistoryPanel 
                    history={history} 
                    onClear={handleClearHistory} 
                    onLoadItem={handleLoadItem}
                />
            </main>
            
            <footer className="relative z-10 py-8 text-center text-slate-400 dark:text-slate-500 text-sm font-medium animate-fade-in border-t border-slate-200/50 dark:border-slate-700/30">
                <p>&copy; {new Date().getFullYear()} Language Translation Tool. Powered by Advanced AI.</p>
            </footer>
        </div>
    );
}

export default App;

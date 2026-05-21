import React, { useState, useEffect, useCallback } from 'react';
import { ArrowRightLeft, Copy, Volume2, Mic, Check, Loader2, Download, Share2, X } from 'lucide-react';
import { LanguageSelector } from './LanguageSelector';
import { LANGUAGES, TARGET_LANGUAGES } from '../utils/languages';
import { translateText } from '../services/api';
import { useTextToSpeech } from '../hooks/useTextToSpeech';
import { useSpeechToText } from '../hooks/useSpeechToText';

const MAX_CHARS = 5000;

export const TranslatorCard = ({ onAddToHistory }) => {
    const [sourceText, setSourceText] = useState('');
    const [translatedText, setTranslatedText] = useState('');
    const [sourceLang, setSourceLang] = useState('auto');
    const [targetLang, setTargetLang] = useState('es');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const [copied, setCopied] = useState(false);

    const { speak, isSpeaking, stop } = useTextToSpeech();
    const { startListening, stopListening, isListening } = useSpeechToText();

    // Listen for history item loads
    useEffect(() => {
        const handleLoad = (e) => {
            const item = e.detail;
            setSourceText(item.text);
            setTranslatedText(item.translatedText);
            setSourceLang(item.source);
            setTargetLang(item.target);
        };
        window.addEventListener('loadTranslation', handleLoad);
        return () => window.removeEventListener('loadTranslation', handleLoad);
    }, []);

    const handleTranslate = async () => {
        if (!sourceText.trim()) return;
        
        setIsLoading(true);
        setError('');
        
        try {
            const data = await translateText(sourceText, sourceLang, targetLang);
            setTranslatedText(data.translatedText);
            
            // Add to history
            onAddToHistory({
                text: sourceText,
                translatedText: data.translatedText,
                source: data.detectedLanguage || sourceLang,
                target: targetLang,
                timestamp: Date.now()
            });
            
        } catch (err) {
            setError(err.message || 'Translation failed');
        } finally {
            setIsLoading(false);
        }
    };

    // Keyboard shortcut for translation (Ctrl+Enter)
    useEffect(() => {
        const handleKeyDown = (e) => {
            if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
                handleTranslate();
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [sourceText, sourceLang, targetLang]);

    const handleSwapLanguages = () => {
        if (sourceLang === 'auto') return; 
        
        setSourceLang(targetLang);
        setTargetLang(sourceLang);
        setSourceText(translatedText);
        setTranslatedText(sourceText);
    };

    const handleCopy = async () => {
        if (!translatedText) return;
        try {
            await navigator.clipboard.writeText(translatedText);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch (err) {
            console.error('Failed to copy', err);
        }
    };

    const handleDownload = () => {
        if (!translatedText) return;
        const blob = new Blob([translatedText], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `translation_${Date.now()}.txt`;
        a.click();
        URL.revokeObjectURL(url);
    };

    const handleShare = async () => {
        if (!translatedText) return;
        if (navigator.share) {
            try {
                await navigator.share({
                    title: 'Translation',
                    text: translatedText
                });
            } catch (err) {
                console.log('Error sharing', err);
            }
        } else {
            handleCopy();
        }
    };

    const handleSpeechToText = () => {
        if (isListening) {
            stopListening();
        } else {
            setSourceText('');
            startListening(sourceLang, (transcript) => {
                setSourceText(transcript);
            });
        }
    };

    const ActionButton = ({ onClick, disabled, active, children, className = '' }) => (
        <button
            onClick={onClick}
            disabled={disabled}
            className={`p-2.5 rounded-xl transition-all duration-200 cursor-pointer
                ${disabled
                    ? 'opacity-40 cursor-not-allowed'
                    : 'hover:bg-slate-100 dark:hover:bg-slate-700/50 hover:scale-105 active:scale-95'
                }
                ${active
                    ? 'bg-indigo-100 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-400'
                    : 'text-slate-500 dark:text-slate-400'
                }
                ${className}
            `}
        >
            {children}
        </button>
    );

    return (
        <div id="translator-card" className="w-full max-w-4xl mx-auto glass-panel rounded-3xl p-6 md:p-8 animate-fade-in relative z-10">
            {/* Error toast */}
            {error && (
                <div className="absolute -top-16 left-4 right-4 flex items-center gap-3 bg-red-50 dark:bg-red-950/80 text-red-600 dark:text-red-400 p-4 rounded-2xl font-medium shadow-lg animate-slide-up border border-red-200 dark:border-red-800/50 backdrop-blur-sm">
                    <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse flex-shrink-0"></div>
                    <span className="text-sm">{error}</span>
                    <button onClick={() => setError('')} className="ml-auto p-1 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/40 transition-colors cursor-pointer">
                        <X className="w-4 h-4" />
                    </button>
                </div>
            )}
            
            {/* Header: Language Selectors and Swap */}
            <div className="flex flex-col md:flex-row items-center gap-4 mb-6">
                <div className="flex-1 w-full">
                    <LanguageSelector 
                        languages={LANGUAGES} 
                        selected={sourceLang} 
                        onChange={setSourceLang}
                        label="From"
                    />
                </div>
                
                <button
                    id="swap-languages"
                    onClick={handleSwapLanguages}
                    disabled={sourceLang === 'auto'}
                    className={`p-3.5 rounded-full glass-button mt-4 md:mt-0 self-center cursor-pointer
                        ${sourceLang === 'auto'
                            ? 'opacity-40 cursor-not-allowed'
                            : 'hover:rotate-180 hover:shadow-lg hover:shadow-indigo-500/10'
                        } transition-all duration-500`}
                >
                    <ArrowRightLeft className="w-5 h-5 text-indigo-500 dark:text-indigo-400" />
                </button>

                <div className="flex-1 w-full">
                    <LanguageSelector 
                        languages={TARGET_LANGUAGES} 
                        selected={targetLang} 
                        onChange={setTargetLang}
                        label="To"
                    />
                </div>
            </div>

            {/* Main Text Areas */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 min-h-[280px] md:min-h-[320px]">
                {/* Source Input */}
                <div className="relative flex flex-col rounded-2xl p-4 md:p-5
                    bg-white/50 dark:bg-slate-900/40
                    border border-slate-200/60 dark:border-slate-700/40
                    transition-all duration-300
                    focus-within:border-indigo-300 dark:focus-within:border-indigo-500/40
                    focus-within:shadow-lg focus-within:shadow-indigo-500/5">
                    <textarea
                        id="source-text"
                        value={sourceText}
                        onChange={(e) => setSourceText(e.target.value.slice(0, MAX_CHARS))}
                        placeholder="Enter text to translate..."
                        className="w-full flex-1 bg-transparent border-none resize-none outline-none
                            text-slate-800 dark:text-slate-100
                            placeholder-slate-400 dark:placeholder-slate-500
                            text-lg md:text-xl leading-relaxed"
                    />
                    <div className="mt-3 flex items-center justify-between text-slate-400 border-t border-slate-200/60 dark:border-slate-700/40 pt-3">
                        <div className="flex gap-1.5">
                            <ActionButton onClick={handleSpeechToText} active={isListening}>
                                <Mic className={`w-5 h-5 ${isListening ? 'animate-pulse' : ''}`} />
                            </ActionButton>
                            {sourceText && (
                                <ActionButton onClick={() => setSourceText('')}>
                                    <X className="w-5 h-5" />
                                </ActionButton>
                            )}
                        </div>
                        <span className={`text-xs font-semibold tabular-nums transition-colors duration-200
                            ${sourceText.length > MAX_CHARS * 0.9
                                ? 'text-amber-500 dark:text-amber-400'
                                : 'text-slate-400 dark:text-slate-500'
                            }`}>
                            {sourceText.length.toLocaleString()} / {MAX_CHARS.toLocaleString()}
                        </span>
                    </div>
                </div>

                {/* Target Output */}
                <div className="relative flex flex-col rounded-2xl p-4 md:p-5
                    bg-indigo-50/60 dark:bg-indigo-950/20
                    border border-indigo-200/40 dark:border-indigo-500/15
                    transition-all duration-300">
                    <div className="w-full flex-1 text-slate-800 dark:text-slate-100 text-lg md:text-xl leading-relaxed overflow-y-auto">
                        {isLoading ? (
                            <div className="h-full flex flex-col items-center justify-center gap-3 text-indigo-500">
                                <Loader2 className="w-8 h-8 animate-spin" />
                                <span className="text-sm font-medium text-indigo-400 dark:text-indigo-300">Translating...</span>
                            </div>
                        ) : translatedText ? (
                            <span className="animate-fade-in">{translatedText}</span>
                        ) : (
                            <span className="text-slate-400 dark:text-slate-500 italic">Translation will appear here...</span>
                        )}
                    </div>
                    
                    <div className="mt-3 flex items-center gap-1.5 border-t border-indigo-200/40 dark:border-indigo-500/15 pt-3">
                        <ActionButton
                            onClick={() => isSpeaking ? stop() : speak(translatedText, targetLang)}
                            disabled={!translatedText}
                            active={isSpeaking}
                        >
                            <Volume2 className="w-5 h-5" />
                        </ActionButton>
                        <ActionButton onClick={handleCopy} disabled={!translatedText}>
                            {copied ? <Check className="w-5 h-5 text-emerald-500" /> : <Copy className="w-5 h-5" />}
                        </ActionButton>
                        <ActionButton onClick={handleDownload} disabled={!translatedText}>
                            <Download className="w-5 h-5" />
                        </ActionButton>
                        <div className="flex-1"></div>
                        <ActionButton onClick={handleShare} disabled={!translatedText}>
                            <Share2 className="w-5 h-5" />
                        </ActionButton>
                    </div>
                </div>
            </div>

            {/* Translate Button */}
            <div className="mt-8 flex justify-center">
                <button
                    id="translate-button"
                    onClick={handleTranslate}
                    disabled={isLoading || !sourceText.trim()}
                    className="group w-full md:w-auto px-10 py-4 rounded-2xl font-bold text-lg text-white
                        bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600
                        dark:from-indigo-500 dark:via-purple-500 dark:to-indigo-500
                        bg-[length:200%_100%] hover:bg-right
                        shadow-[0_0_30px_-8px_rgba(99,102,241,0.5)]
                        hover:shadow-[0_0_40px_-5px_rgba(99,102,241,0.6)]
                        hover:-translate-y-0.5
                        disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none disabled:transform-none
                        transition-all duration-500 cursor-pointer
                        active:scale-[0.98]"
                >
                    {isLoading ? (
                        <span className="flex items-center gap-2">
                            <Loader2 className="w-5 h-5 animate-spin" />
                            Translating...
                        </span>
                    ) : (
                        'Translate Now'
                    )}
                </button>
            </div>

            {/* Keyboard shortcut hint */}
            <div className="mt-5 text-center text-xs text-slate-400 dark:text-slate-500 font-medium">
                Tip: Press{' '}
                <kbd className="px-2 py-1 bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-md mx-0.5 font-mono text-[11px] shadow-sm">Ctrl</kbd>
                {' '}+{' '}
                <kbd className="px-2 py-1 bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-md mx-0.5 font-mono text-[11px] shadow-sm">Enter</kbd>
                {' '}to translate quickly.
            </div>
        </div>
    );
};

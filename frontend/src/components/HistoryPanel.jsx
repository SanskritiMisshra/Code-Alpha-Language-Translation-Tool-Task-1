import React from 'react';
import { History, Trash2, ArrowRight } from 'lucide-react';
import { LANGUAGES } from '../utils/languages';

export const HistoryPanel = ({ history, onClear, onLoadItem }) => {
    
    const getLanguageName = (code) => {
        const lang = LANGUAGES.find(l => l.code === code);
        return lang ? lang.name : code;
    };

    if (history.length === 0) return null;

    return (
        <div id="history-panel" className="w-full max-w-4xl mx-auto mt-10 glass-panel rounded-2xl p-6 md:p-8 animate-slide-up">
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2.5 text-indigo-600 dark:text-indigo-400">
                    <div className="p-2 rounded-xl bg-indigo-50 dark:bg-indigo-900/30">
                        <History className="w-5 h-5" />
                    </div>
                    <h3 className="font-bold text-lg">Translation History</h3>
                </div>
                <button
                    id="clear-history"
                    onClick={onClear}
                    className="flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-xl transition-all duration-200 cursor-pointer
                        text-red-500 dark:text-red-400
                        hover:bg-red-50 dark:hover:bg-red-900/20
                        border border-transparent hover:border-red-200 dark:hover:border-red-800/30
                        active:scale-95"
                >
                    <Trash2 className="w-4 h-4" />
                    Clear All
                </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {history.map((item, index) => (
                    <div 
                        key={index}
                        onClick={() => onLoadItem(item)}
                        className="group p-4 rounded-2xl cursor-pointer transition-all duration-300
                            bg-white/50 dark:bg-slate-800/40
                            border border-slate-200/50 dark:border-slate-700/40
                            hover:bg-white/80 dark:hover:bg-slate-800/70
                            hover:border-indigo-200/50 dark:hover:border-indigo-500/20
                            hover:shadow-lg hover:shadow-indigo-500/5
                            hover:-translate-y-0.5
                            active:scale-[0.99]"
                    >
                        {/* Language direction badge */}
                        <div className="flex items-center gap-2 text-xs font-bold mb-3">
                            <span className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-700/60 text-slate-500 dark:text-slate-400">
                                {getLanguageName(item.source)}
                            </span>
                            <ArrowRight className="w-3 h-3 text-indigo-400 dark:text-indigo-500 group-hover:translate-x-0.5 transition-transform" />
                            <span className="px-2.5 py-1 rounded-lg bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400">
                                {getLanguageName(item.target)}
                            </span>
                        </div>
                        {/* Source text */}
                        <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-2 mb-2 leading-relaxed">
                            {item.text}
                        </p>
                        {/* Translated text */}
                        <p className="text-sm font-semibold text-indigo-700 dark:text-indigo-300 line-clamp-2 leading-relaxed">
                            {item.translatedText}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
};

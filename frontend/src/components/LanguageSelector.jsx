import React, { useState, useRef, useEffect } from 'react';
import { Search, ChevronDown } from 'lucide-react';

export const LanguageSelector = ({ languages, selected, onChange, label }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [search, setSearch] = useState('');
    const dropdownRef = useRef(null);
    const inputRef = useRef(null);

    const filteredLanguages = languages.filter(lang => 
        lang.name.toLowerCase().includes(search.toLowerCase()) || 
        lang.code.toLowerCase().includes(search.toLowerCase())
    );

    const selectedLang = languages.find(l => l.code === selected);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsOpen(false);
                setSearch('');
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    useEffect(() => {
        if (isOpen && inputRef.current) {
            inputRef.current.focus();
        }
    }, [isOpen]);

    return (
        <div className="relative w-full" ref={dropdownRef}>
            {label && (
                <label className="block text-xs font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500 mb-1.5 pl-1">
                    {label}
                </label>
            )}
            <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                className={`w-full flex items-center justify-between px-4 py-3.5 rounded-xl
                    bg-white/60 dark:bg-slate-800/50
                    border transition-all duration-200 text-left cursor-pointer
                    ${isOpen
                        ? 'border-indigo-300 dark:border-indigo-500/40 shadow-lg shadow-indigo-500/5 ring-2 ring-indigo-500/10'
                        : 'border-slate-200/70 dark:border-slate-700/50 hover:border-slate-300 dark:hover:border-slate-600'
                    }
                    hover:bg-white/80 dark:hover:bg-slate-800/70`}
            >
                <div className="flex items-center gap-2.5">
                    <span className="text-xl">{selectedLang?.flag}</span>
                    <span className="font-semibold text-slate-700 dark:text-slate-200">{selectedLang?.name}</span>
                </div>
                <ChevronDown className={`w-4 h-4 text-slate-400 dark:text-slate-500 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
            </button>

            {isOpen && (
                <div className="absolute z-30 w-full mt-2 rounded-2xl shadow-2xl overflow-hidden animate-fade-in
                    bg-white dark:bg-slate-800
                    border border-slate-200/80 dark:border-slate-700/60
                    dark:shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)]">
                    {/* Search */}
                    <div className="p-2.5 border-b border-slate-100 dark:border-slate-700/60 relative">
                        <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 dark:text-slate-500" />
                        <input
                            ref={inputRef}
                            type="text"
                            placeholder="Search language..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full pl-9 pr-4 py-2.5 rounded-xl text-sm outline-none
                                bg-slate-50 dark:bg-slate-900/60
                                text-slate-700 dark:text-slate-200
                                placeholder-slate-400 dark:placeholder-slate-500
                                border border-transparent
                                focus:border-indigo-300 dark:focus:border-indigo-500/40
                                focus:ring-2 focus:ring-indigo-500/10
                                transition-all duration-200"
                        />
                    </div>
                    {/* Language List */}
                    <ul className="max-h-60 overflow-y-auto p-2 space-y-0.5">
                        {filteredLanguages.map(lang => (
                            <li key={lang.code}>
                                <button
                                    onClick={() => {
                                        onChange(lang.code);
                                        setIsOpen(false);
                                        setSearch('');
                                    }}
                                    className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-left transition-all duration-200 cursor-pointer
                                        ${selected === lang.code 
                                            ? 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 font-semibold border border-indigo-200/50 dark:border-indigo-500/20' 
                                            : 'hover:bg-slate-50 dark:hover:bg-slate-700/40 text-slate-700 dark:text-slate-300 border border-transparent'
                                        }`}
                                >
                                    <span className="text-xl">{lang.flag}</span>
                                    <span className="font-medium">{lang.name}</span>
                                    {selected === lang.code && (
                                        <span className="ml-auto w-2 h-2 rounded-full bg-indigo-500 dark:bg-indigo-400"></span>
                                    )}
                                </button>
                            </li>
                        ))}
                        {filteredLanguages.length === 0 && (
                            <li className="px-4 py-6 text-sm text-slate-400 dark:text-slate-500 text-center font-medium">
                                No languages found.
                            </li>
                        )}
                    </ul>
                </div>
            )}
        </div>
    );
};

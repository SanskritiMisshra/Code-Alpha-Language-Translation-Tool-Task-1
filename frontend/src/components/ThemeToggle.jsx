import React, { useEffect, useState } from 'react';
import { Sun, Moon } from 'lucide-react';

export const ThemeToggle = () => {
    const [theme, setTheme] = useState(() => {
        const saved = localStorage.getItem('theme');
        if (saved) return saved;
        // Respect system preference
        if (window.matchMedia?.('(prefers-color-scheme: dark)').matches) return 'dark';
        return 'light';
    });
    const [isAnimating, setIsAnimating] = useState(false);

    useEffect(() => {
        const root = document.documentElement;
        if (theme === 'dark') {
            root.classList.add('dark');
        } else {
            root.classList.remove('dark');
        }
        localStorage.setItem('theme', theme);
    }, [theme]);

    const toggleTheme = () => {
        setIsAnimating(true);
        setTheme(prev => prev === 'dark' ? 'light' : 'dark');
        setTimeout(() => setIsAnimating(false), 600);
    };

    return (
        <button
            id="theme-toggle"
            onClick={toggleTheme}
            className="theme-toggle-btn fixed top-5 right-5 z-50 p-3.5 rounded-full glass-button shadow-lg flex items-center justify-center group cursor-pointer"
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
        >
            <div className="relative w-5 h-5">
                {/* Sun icon for dark mode (click to go light) */}
                <Sun
                    className={`absolute inset-0 w-5 h-5 text-amber-400 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]
                        ${theme === 'dark'
                            ? 'opacity-100 rotate-0 scale-100'
                            : 'opacity-0 rotate-90 scale-50'
                        }
                        ${isAnimating && theme === 'light' ? 'animate-spin' : ''}
                    `}
                />
                {/* Moon icon for light mode (click to go dark) */}
                <Moon
                    className={`absolute inset-0 w-5 h-5 text-indigo-500 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]
                        ${theme === 'light'
                            ? 'opacity-100 rotate-0 scale-100'
                            : 'opacity-0 -rotate-90 scale-50'
                        }
                    `}
                />
            </div>
        </button>
    );
};

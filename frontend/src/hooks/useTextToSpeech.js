import { useState, useEffect, useCallback, useRef } from 'react';

export const useTextToSpeech = () => {
    const [isSpeaking, setIsSpeaking] = useState(false);
    const [supported, setSupported] = useState(true);
    const utteranceRef = useRef(null);

    useEffect(() => {
        if (!('speechSynthesis' in window)) {
            setSupported(false);
        } else {
            // Force load voices to prevent delay on first use
            const loadVoices = () => window.speechSynthesis.getVoices();
            loadVoices();
            if (window.speechSynthesis.onvoiceschanged !== undefined) {
                window.speechSynthesis.onvoiceschanged = loadVoices;
            }
        }
    }, []);

    const speak = useCallback((text, langCode) => {
        if (!supported || !text) return;

        window.speechSynthesis.cancel(); // Stop any ongoing speech

        const utterance = new SpeechSynthesisUtterance(text);
        
        // Map common codes to broader regions if needed, though most browsers handle base codes
        const targetLang = langCode === 'auto' ? 'en' : langCode;
        utterance.lang = targetLang;

        // Try to find a local voice for instant playback to avoid network latency
        const voices = window.speechSynthesis.getVoices();
        if (voices.length > 0) {
            // Look for a local voice matching the language
            let voice = voices.find(v => v.lang.startsWith(targetLang) && v.localService);
            
            // Fallback to any voice matching the language
            if (!voice) {
                voice = voices.find(v => v.lang.startsWith(targetLang));
            }
            
            if (voice) {
                utterance.voice = voice;
            }
        }

        utterance.onstart = () => setIsSpeaking(true);
        utterance.onend = () => setIsSpeaking(false);
        utterance.onerror = (e) => {
            console.error('SpeechSynthesis error:', e);
            setIsSpeaking(false);
        };

        utteranceRef.current = utterance; // Prevent garbage collection bug
        window.speechSynthesis.speak(utterance);
    }, [supported]);

    const stop = useCallback(() => {
        if (!supported) return;
        window.speechSynthesis.cancel();
        setIsSpeaking(false);
    }, [supported]);

    return { speak, stop, isSpeaking, supported };
};

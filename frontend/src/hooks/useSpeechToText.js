import { useState, useEffect, useCallback } from 'react';

export const useSpeechToText = () => {
    const [isListening, setIsListening] = useState(false);
    const [supported, setSupported] = useState(true);
    const [recognition, setRecognition] = useState(null);

    useEffect(() => {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SpeechRecognition) {
            setSupported(false);
            return;
        }

        const recognitionInstance = new SpeechRecognition();
        recognitionInstance.continuous = true;
        recognitionInstance.interimResults = true;
        
        setRecognition(recognitionInstance);
    }, []);

    const startListening = useCallback((langCode, onResult) => {
        if (!supported || !recognition) return;

        recognition.lang = langCode === 'auto' ? 'en-US' : langCode;
        
        recognition.onstart = () => setIsListening(true);
        
        recognition.onresult = (event) => {
            let finalTranscript = '';
            for (let i = event.resultIndex; i < event.results.length; ++i) {
                if (event.results[i].isFinal) {
                    finalTranscript += event.results[i][0].transcript;
                }
            }
            if (finalTranscript) {
                onResult(finalTranscript);
            }
        };

        recognition.onerror = (event) => {
            console.error('Speech recognition error', event.error);
            setIsListening(false);
        };

        recognition.onend = () => {
            setIsListening(false);
        };

        try {
            recognition.start();
        } catch (error) {
            console.error(error);
        }
    }, [supported, recognition]);

    const stopListening = useCallback(() => {
        if (!supported || !recognition) return;
        recognition.stop();
        setIsListening(false);
    }, [supported, recognition]);

    return { isListening, supported, startListening, stopListening };
};

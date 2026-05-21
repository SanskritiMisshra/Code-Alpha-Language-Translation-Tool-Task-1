const axios = require('axios');

/**
 * Translates text using Google's public translate endpoint (GTX).
 * This endpoint is reliable, free, and does not require an API key.
 * 
 * @param {string} text - Text to translate
 * @param {string} source - Source language code (e.g. 'en', 'auto')
 * @param {string} target - Target language code (e.g. 'es')
 * @returns {Promise<{translatedText: string, detectedLanguage: string}>}
 */
const translateWithGoogle = async (text, source, target) => {
    try {
        const url = `https://translate.googleapis.com/translate_a/single`;
        const params = {
            client: 'gtx',
            sl: source === 'auto' ? 'auto' : source,
            tl: target,
            dt: 't',
            q: text
        };

        const response = await axios.get(url, { params });
        
        let translatedText = '';
        const data = response.data;
        
        if (Array.isArray(data) && Array.isArray(data[0])) {
            data[0].forEach(part => {
                if (part[0]) {
                    translatedText += part[0];
                }
            });
        }
        
        let detectedLanguage = source;
        if (data.length > 2 && typeof data[2] === 'string') {
            detectedLanguage = data[2];
        }

        return { translatedText, detectedLanguage };
    } catch (error) {
        console.error("Google Translate API Error:", error.message);
        throw new Error('Translation service unavailable. Please try again later.');
    }
};

module.exports = {
    translateWithGoogle
};

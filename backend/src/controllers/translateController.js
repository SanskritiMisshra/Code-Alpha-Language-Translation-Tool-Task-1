const { translateWithGoogle } = require('../services/translateService');

const translateText = async (req, res, next) => {
    try {
        const { text, source, target } = req.body;
        
        const result = await translateWithGoogle(text, source, target);
        
        res.json({
            translatedText: result.translatedText,
            detectedLanguage: result.detectedLanguage,
            source: source,
            target: target
        });
    } catch (error) {
        console.error('Translation error:', error.message);
        res.status(500).json({ 
            error: 'Failed to translate text', 
            details: error.message 
        });
    }
};

module.exports = {
    translateText
};

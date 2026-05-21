const validateTranslate = (req, res, next) => {
    const { text, source, target } = req.body;
    
    if (!text || typeof text !== 'string') {
        return res.status(400).json({ error: 'Text is required and must be a string' });
    }
    
    if (text.length > 5000) {
        return res.status(400).json({ error: 'Text exceeds maximum character limit of 5000' });
    }

    if (!source || typeof source !== 'string') {
        return res.status(400).json({ error: 'Source language code is required' });
    }

    if (!target || typeof target !== 'string') {
        return res.status(400).json({ error: 'Target language code is required' });
    }

    next();
};

module.exports = {
    validateTranslate
};

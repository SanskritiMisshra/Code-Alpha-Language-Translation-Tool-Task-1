import axios from 'axios';

const api = axios.create({
    baseURL: '/api',
    headers: {
        'Content-Type': 'application/json'
    }
});

export const translateText = async (text, source, target) => {
    try {
        const response = await api.post('/translate', {
            text,
            source,
            target
        });
        return response.data;
    } catch (error) {
        if (error.response) {
            throw new Error(error.response.data.error || 'Translation failed');
        }
        throw new Error('Network error or server unavailable');
    }
};

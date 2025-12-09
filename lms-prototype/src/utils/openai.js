const API_KEY = import.meta.env.VITE_OPENAI_API_KEY;
const API_URL = 'https://api.openai.com/v1/chat/completions';

/**
 * Calls OpenAI API with the given messages.
 * @param {Array} messages - List of message objects {role, content}.
 * @param {boolean} jsonMode - Whether to enforce JSON output.
 * @returns {Promise<string>} - The content of the assistant's response.
 */
export const generateAIResponse = async (messages, jsonMode = false) => {
    if (!API_KEY) {
        throw new Error('Missing VITE_OPENAI_API_KEY in .env file');
    }

    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${API_KEY}`
            },
            body: JSON.stringify({
                model: 'gpt-4o-mini',
                messages: messages,
                response_format: jsonMode ? { type: "json_object" } : undefined,
                temperature: 0.7,
            })
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error?.message || 'OpenAI API request failed');
        }

        const data = await response.json();
        return data.choices[0].message.content;
    } catch (error) {
        console.error('AI Generation Error:', error);
        throw error;
    }
};

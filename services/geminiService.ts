import { GoogleGenAI } from "@google/genai";

// Fix: The original code used `import.meta.env` which caused a TypeScript error and did not follow the coding guidelines.
// The guidelines mandate using `process.env.API_KEY` and initializing the client directly, assuming the key is always present.
const ai = new GoogleGenAI({apiKey: process.env.API_KEY});


export const getCityGuide = async (cityName: string): Promise<string> => {
    // Fix: Removed the check for `ai` being initialized as it is now a constant and the API key is assumed to exist.
    // Errors during API calls will be caught by the try-catch block.
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: `Предоставь краткий и увлекательный путеводитель для туриста, посещающего ${cityName}. Сосредоточься на 2-3 обязательных для посещения местах и одном уникальном местном блюде, которое стоит попробовать. Отвечай на русском языке. Отформатируй ответ как простой текст, без Markdown.`,
        });
        
        return response.text;
    } catch (error) {
        console.error("Error fetching city guide from Gemini:", error);
        return "К сожалению, не удалось получить совет о путешествии. Пожалуйста, попробуйте позже.";
    }
};

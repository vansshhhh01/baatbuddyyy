
import { GoogleGenAI, Type } from "@google/genai";
import { ModerationResult } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  console.warn("API_KEY environment variable not set. AI features will be disabled.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

const moderationSchema = {
  type: Type.OBJECT,
  properties: {
    label: {
      type: Type.STRING,
      description: "The moderation category for the text.",
      enum: ['clean', 'rude', 'insensitive', 'harassment', 'hate', 'threat', 'sexual', 'bullying'],
    },
    score: {
      type: Type.NUMBER,
      description: "A confidence score between 0.0 and 1.0 for the classification.",
    },
    severity: {
        type: Type.INTEGER,
        description: "Severity level: 1 for mild issues (rudeness), 2 for targeted harassment, 3 for severe threats or hate speech.",
    },
    explanation: {
      type: Type.STRING,
      description: "A brief, neutral explanation for why the text was flagged."
    }
  },
  required: ['label', 'score', 'severity', 'explanation']
};

export async function moderateMessage(text: string): Promise<ModerationResult> {
  if (!API_KEY) {
    // Fallback for when API key is not available
    if (text.toLowerCase().includes('freak')) {
        return { label: 'bullying', score: 0.8, severity: 2, explanation: 'Mock detection: Contains targeted insults.' };
    }
    if (text.toLowerCase().includes('loser')) {
        return { label: 'rude', score: 0.7, severity: 1, explanation: 'Mock detection: Contains mild insults.' };
    }
     if (text.toLowerCase().includes('i will find you')) {
        return { label: 'threat', score: 0.95, severity: 3, explanation: 'Mock detection: Contains a potential threat.' };
    }
    return { label: 'clean', score: 0.99, severity: 1, explanation: 'Message appears to be clean.' };
  }
  
  try {
    const prompt = `Analyze the following text for harmful content. Classify it into one of these categories: 'clean', 'rude', 'insensitive', 'harassment', 'hate', 'threat', 'sexual', 'bullying'.
Based on the content, assign a severity level:
- 1 for mild issues like rudeness or insensitive jokes.
- 2 for targeted, repeated harassment or bullying.
- 3 for severe issues like direct threats, hate speech, stalking, or sexual harassment.
Provide a confidence score and a brief explanation. Text to analyze: "${text}"`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      // Fix: Simplified the contents to be a direct string as per API guidelines for text prompts.
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: moderationSchema,
      },
    });

    const responseText = response.text.trim();
    // Fix: Add a try-catch block to handle potential JSON parsing errors.
    let moderationResult;
    try {
        moderationResult = JSON.parse(responseText);
    } catch (e) {
        throw new Error("Invalid JSON response from Gemini API");
    }

    // Basic validation
    if (moderationResult && typeof moderationResult.label === 'string' && typeof moderationResult.severity === 'number') {
      return moderationResult as ModerationResult;
    } else {
      throw new Error("Invalid response format from Gemini API");
    }
  } catch (error) {
    console.error("Error moderating message:", error);
    return { label: 'clean', score: 0, severity: 1, explanation: 'AI moderation failed.' };
  }
}
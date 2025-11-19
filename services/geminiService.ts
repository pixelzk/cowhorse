import { GoogleGenAI } from "@google/genai";
import { TimeOfDay } from '../types';

const apiKey = process.env.API_KEY || '';

export const generateStory = async (speed: number, timeOfDay: TimeOfDay): Promise<string> => {
  if (!apiKey) {
    return "Please configure your API_KEY to hear what the cow has to say!";
  }

  try {
    const ai = new GoogleGenAI({ apiKey });
    
    let speedDesc = "trotting leisurely";
    if (speed > 1.5) speedDesc = "galloping at full speed";
    else if (speed < 0.5) speedDesc = "standing still";

    const prompt = `
      Write a short, witty, one-sentence caption or thought bubble from the perspective of a cow riding on the back of a horse.
      Context: They are ${speedDesc} during the ${timeOfDay.toLowerCase()}.
      Keep it under 20 words. Make it funny.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text.trim();
  } catch (error) {
    console.error("Error generating story:", error);
    return "Moo? (The cow is lost for words right now)";
  }
};
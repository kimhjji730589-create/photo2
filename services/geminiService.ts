
import { GoogleGenAI } from "@google/genai";
import { ImageData } from "../types";

export const transformToProfessionalPortrait = async (
  sourceImage: ImageData
): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const base64Data = sourceImage.base64.split(',')[1];

  const prompt = `
    Transform this person's photo into a sophisticated, modern business profile picture.
    
    Key Transformations:
    1. Background: Change the background to a "sophisticated IT startup office" (minimalist interior, warm wood accents, blurred office plants, or high-tech glass walls, subtle natural depth of field).
    2. Attire: Change the clothing to "clean business casual" (e.g., a high-quality knit sweater, a stylish blazer over a premium T-shirt, or a clean linen shirt). No stiff formal suits.
    3. Lighting: Soft, modern ambient lighting typical of a high-end office space.
    4. Identity: Crucially, maintain the person's facial features and identity perfectly.
    5. Aesthetics: High-end, "Instagram-worthy" aesthetic, clean and professional but friendly and approachable.
    
    Output only the transformed image without any text or borders.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            inlineData: {
              data: base64Data,
              mimeType: sourceImage.mimeType,
            },
          },
          {
            text: prompt,
          },
        ],
      },
    });

    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
      }
    }
    
    throw new Error("No image generated.");
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};

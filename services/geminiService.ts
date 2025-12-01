import { GoogleGenAI, Type } from "@google/genai";
import { BrandIdea } from "../types";

// Helper to get API key safely
const getApiKey = () => process.env.API_KEY || '';

/**
 * Generates a brand name and concept if the user has no idea.
 */
export const generateBrandIdea = async (): Promise<BrandIdea> => {
  const apiKey = getApiKey();
  if (!apiKey) throw new Error("API Key not found");

  const ai = new GoogleGenAI({ apiKey });
  
  // Prompt updated to request Spanish/Global names suitable for a general store
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: "Crea un nombre de marca pegadizo, moderno y único para una nueva tienda de Shopify que vende artículos generales de tendencia (aún sin definir). Proporciona también una descripción muy breve y una categoría sugerida. El nombre debe funcionar internacionalmente. Return JSON.",
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          description: { type: Type.STRING },
          suggestedNiche: { type: Type.STRING }
        },
        required: ["name", "description", "suggestedNiche"]
      }
    }
  });

  const text = response.text;
  if (!text) throw new Error("Failed to generate brand idea");

  try {
    return JSON.parse(text) as BrandIdea;
  } catch (e) {
    throw new Error("Failed to parse brand idea");
  }
};

/**
 * Generates a logo image based on configuration.
 */
export const generateLogoImage = async (
  brandName: string,
  niche: string,
  style: string,
  colors: string
): Promise<{ imageUrl: string; prompt: string }> => {
  const apiKey = getApiKey();
  if (!apiKey) throw new Error("API Key not found");

  const ai = new GoogleGenAI({ apiKey });

  // Enhanced prompt engineering for better results
  // We include explicit instructions to handle the "General Store / Undecided" case
  // by focusing on abstract, versatile branding.
  const prompt = `
    Design a professional vector logo for a Shopify brand named "${brandName}".
    Industry/Niche: ${niche} (If the niche is general or undecided, focus on abstract, versatile concepts representing growth, lifestyle, or shopping).
    Visual Style: ${style}.
    Color Palette: ${colors}.
    
    Requirements:
    - High quality, vector art style, flat design.
    - Minimalist and modern aesthetics (CRITICAL).
    - White background.
    - No realistic photography, no complex details.
    - Strong, bold shapes.
    - Center aligned.
    - If the style is typography, focus on the text "${brandName}" with a unique font modification.
    - If the style is abstract or symbol, focus on a unique icon that is memorable.
  `.trim();

  // Using gemini-2.5-flash-image as requested for standard generation
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: {
      parts: [{ text: prompt }]
    },
    config: {
      // imageConfig could be added here if we wanted strict aspect ratios, 
      // but defaults are usually fine for logos (1:1).
    }
  });

  let imageUrl = '';
  
  // Iterate parts to find the image
  if (response.candidates?.[0]?.content?.parts) {
    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData && part.inlineData.data) {
        imageUrl = `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
        break;
      }
    }
  }

  if (!imageUrl) {
    throw new Error("No image generated.");
  }

  return { imageUrl, prompt };
};
import { GoogleGenAI } from "@google/genai";
import { AspectRatio } from "../types";

export const generateImage = async (
  prompt: string,
  aspectRatio: AspectRatio,
  isHD: boolean
): Promise<string> => {
  let modelName = 'gemini-2.5-flash-image';

  // Logic for HD / Pro model selection
  if (isHD) {
    modelName = 'gemini-3-pro-image-preview';
    const win = window as any;
    if (win.aistudio) {
      const hasKey = await win.aistudio.hasSelectedApiKey();
      if (!hasKey) {
        await win.aistudio.openSelectKey();
      }
    }
  }

  // Always create a new instance to ensure we pick up any newly selected key
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  try {
    const response = await ai.models.generateContent({
      model: modelName,
      contents: {
        parts: [{ text: prompt }],
      },
      config: {
        imageConfig: {
          aspectRatio: aspectRatio,
          // imageSize is only supported on the Pro model
          imageSize: isHD ? "2K" : undefined, 
        },
      },
    });

    if (!response.candidates || response.candidates.length === 0) {
      throw new Error("No candidates returned from API");
    }

    const content = response.candidates[0].content;
    
    // Iterate parts to find the image
    for (const part of content?.parts || []) {
      if (part.inlineData && part.inlineData.data) {
        return `data:${part.inlineData.mimeType || 'image/png'};base64,${part.inlineData.data}`;
      }
    }

    throw new Error("No image data found in response");
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};
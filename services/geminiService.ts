
import { GoogleGenAI, Modality } from "@google/genai";
import { Character, Environment } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });


const extractBase64FromDataUrl = (dataUrl: string): string => {
  return dataUrl.split(',')[1];
};

export const generateCharacterPortrait = async (
    description: string, 
    artStyle: string,
    sharpness: 'Smooth' | 'Natural' | 'Sharp' = 'Natural',
    zoom: 'Close-up' | 'Medium Shot' | 'Full Body' = 'Medium Shot',
    aspectRatio: '1:1' | '2:3' | '16:9' = '1:1'
): Promise<string> => {
  try {
    const prompt = `Create a masterpiece, 8K ultra-high resolution, professional character portrait with cinematic lighting and tack sharp focus. The image must be safe for work, with no text, watermarks, or artifacts.

    **Core Directives:**
    - **Art Style:** ${artStyle}. This is the most important directive; adhere to it strictly.
    - **Character Description:** ${description}. Capture every detail accurately.
    - **Framing:** ${zoom}. adhere to this strictly, ensuring the character is framed accordingly. 
    - **Image Texture:** ${sharpness} detail.
    - **Background:** Neutral gray studio background to emphasize the character.
    - **Composition:** The character should be the central focus, looking forward unless specified otherwise in the description.`;
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [{ text: prompt }],
      },
      config: {
        imageConfig: {
          aspectRatio: aspectRatio,
        },
        responseModalities: [Modality.IMAGE],
      },
    });

    const candidate = response.candidates?.[0];
    if (candidate?.content?.parts) {
      for (const part of candidate.content.parts) {
        if (part.inlineData) {
          const base64ImageBytes: string = part.inlineData.data;
          return `data:${part.inlineData.mimeType};base64,${base64ImageBytes}`;
        }
      }
    }
    
    if (response.promptFeedback) {
        console.error("Image generation blocked:", JSON.stringify(response.promptFeedback, null, 2));
        throw new Error(`Image generation failed due to safety filters. Reason: ${response.promptFeedback.blockReason}`);
    }
    
    throw new Error("No image data found in Gemini API response. The response may have been empty or blocked.");

  } catch (error) {
    console.error("Error generating character portrait:", error);
    throw error;
  }
};

export const generateEnvironment = async (
    description: string, 
    environmentType: string,
    sharpness: 'Smooth' | 'Natural' | 'Sharp' = 'Natural',
    aspectRatio: '1:1' | '4:5' | '16:9' = '16:9'
): Promise<string> => {
    try {
      const prompt = `Create a masterpiece, 8K ultra-high resolution, professional environment concept art with cinematic lighting and breathtaking detail. The image must be safe for work, with no text, watermarks, or artifacts.

      **Core Directives:**
      - **Environment Type:** ${environmentType}.
      - **Environment Description:** ${description}. Realize this vision with immersive detail and atmosphere.
      - **Image Texture:** ${sharpness} detail.
      - **Aspect Ratio:** ${aspectRatio}.
      - **Composition:** Generate a beautiful and compelling landscape or interior scene. Avoid including people or characters unless explicitly requested in the description.`;
      
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
          parts: [{ text: prompt }],
        },
        config: {
          imageConfig: {
            aspectRatio: aspectRatio,
          },
          responseModalities: [Modality.IMAGE],
        },
      });
  
      const candidate = response.candidates?.[0];
      if (candidate?.content?.parts) {
        for (const part of candidate.content.parts) {
          if (part.inlineData) {
            const base64ImageBytes: string = part.inlineData.data;
            return `data:${part.inlineData.mimeType};base64,${base64ImageBytes}`;
          }
        }
      }

      if (response.promptFeedback) {
          console.error("Image generation blocked:", JSON.stringify(response.promptFeedback, null, 2));
          throw new Error(`Image generation failed due to safety filters. Reason: ${response.promptFeedback.blockReason}`);
      }
      
      throw new Error("No image data found in Gemini API response. The response may have been empty or blocked.");
  
    } catch (error) {
      console.error("Error generating environment:", error);
      throw error;
    }
  };


export const generateFinalScene = async (scenePrompt: string, characters: Character[], environment: Environment): Promise<string> => {
  try {
    const parts: any[] = [
      {
        text: `Generate an 8K ultra-high resolution, cinematic, and highly detailed scene based on the following prompt, environment reference, and character references.
        Scene Prompt: ${scenePrompt}.
        The primary environment for the scene is based on the provided environment reference image.
        Crucially, ensure the characters in the scene are the *exact same* characters from the reference images provided. Pay close attention to their faces and all body features to maintain perfect consistency. For clothing and poses, you may adapt as needed to fit the scene as per the scene prompt if specified or else refer the environment and characters, but facial and physical features must match exactly.`
      }
    ];

    if (environment.imageUrl) {
        parts.push({text: `This is the reference image for the Environment. Its description is: ${environment.description}`});
        parts.push({
            inlineData: {
                data: extractBase64FromDataUrl(environment.imageUrl),
                mimeType: 'image/png',
            },
        });
    }

    characters.forEach((character, index) => {
      if (character.imageUrl) {
        parts.push({text: `This is the reference image for Character ${index + 1} (${character.name}). Their description is: ${character.description}`});
        parts.push({
          inlineData: {
            data: extractBase64FromDataUrl(character.imageUrl),
            mimeType: 'image/png',
          },
        });
      }
    });

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: { parts },
      config: {
        imageConfig: {
          aspectRatio: '16:9',
        },
        responseModalities: [Modality.IMAGE],
      },
    });

    const candidate = response.candidates?.[0];
    if (candidate?.content?.parts) {
      for (const part of candidate.content.parts) {
        if (part.inlineData) {
          const base64ImageBytes: string = part.inlineData.data;
          return `data:${part.inlineData.mimeType};base64,${base64ImageBytes}`;
        }
      }
    }
    
    if (response.promptFeedback) {
        console.error("Image generation blocked:", JSON.stringify(response.promptFeedback, null, 2));
        throw new Error(`Image generation failed due to safety filters. Reason: ${response.promptFeedback.blockReason}`);
    }

    throw new Error("No image data found in Gemini API response for the final scene. The response may have been empty or blocked.");

  } catch (error) {
    console.error("Error generating final scene:", error);
    throw error;
  }
};

import { GoogleGenAI } from "@google/genai";
import { AspectRatio } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateImage = async (prompt: string, aspectRatio: AspectRatio): Promise<string> => {
    try {
        const response = await ai.models.generateImages({
            model: 'imagen-4.0-generate-001',
            prompt: `A vibrant, high-resolution ${aspectRatio} aspect ratio youtube thumbnail background for: ${prompt}, photorealistic, cinematic lighting`,
            config: {
                numberOfImages: 1,
                outputMimeType: 'image/jpeg',
                aspectRatio: aspectRatio,
            },
        });

        if (response.generatedImages && response.generatedImages.length > 0) {
            return response.generatedImages[0].image.imageBytes;
        } else {
            throw new Error("No image was generated.");
        }
    } catch (error) {
        console.error("Error generating image with Gemini:", error);
        throw error;
    }
};

export const generateLayerImage = async (prompt: string, backgroundColor: string): Promise<string> => {
    try {
        const backgroundInstruction = backgroundColor === 'transparent'
            ? 'The object must be perfectly isolated. The background MUST be 100% transparent (alpha channel), not white, black, or any other color or pattern.'
            : `The object must be perfectly isolated on a solid, opaque ${backgroundColor} background. No shadows.`;
        
        const finalPrompt = `A high-quality, photorealistic PNG image of a single object: ${prompt}. ${backgroundInstruction} The object should be centered and fill the 1:1 aspect ratio frame.`;

        const response = await ai.models.generateImages({
            model: 'imagen-4.0-generate-001',
            prompt: finalPrompt,
            config: {
                numberOfImages: 1,
                outputMimeType: 'image/png', // PNG to support potential transparency
                aspectRatio: '1:1',
            },
        });

        if (response.generatedImages && response.generatedImages.length > 0) {
            return response.generatedImages[0].image.imageBytes;
        } else {
            throw new Error("No image was generated for the layer.");
        }
    } catch (error) {
        console.error("Error generating layer image with Gemini:", error);
        throw error;
    }
};
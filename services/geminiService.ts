import { GoogleGenAI, Modality } from "@google/genai";

const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      const result = reader.result as string;
      // The result is a data URL like "data:image/png;base64,iVBORw0KGgo...".
      // We only need the base64 part.
      const base64String = result.split(',')[1];
      resolve(base64String);
    };
    reader.onerror = (error) => reject(error);
  });
};

export const editImageWithGemini = async (imageFiles: File[], prompt: string): Promise<string> => {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable is not set.");
  }
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  try {
    const imageParts = await Promise.all(
        imageFiles.map(async (file) => {
            const base64Data = await fileToBase64(file);
            return {
                inlineData: {
                    data: base64Data,
                    mimeType: file.type,
                },
            };
        })
    );
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image', // 'nano banana'
      contents: {
        parts: [
          ...imageParts,
          {
            text: prompt,
          },
        ],
      },
      config: {
          responseModalities: [Modality.IMAGE],
      },
    });

    if (!response.candidates || response.candidates.length === 0) {
      const blockReason = response.promptFeedback?.blockReason;
      if (blockReason) {
          throw new Error(`Request was blocked: ${blockReason}. ${response.promptFeedback?.blockReasonMessage || ''}`);
      }
      throw new Error("No candidates returned from the API. The request may have been blocked or the model could not generate a response.");
    }
  
    const candidate = response.candidates[0];

    // Although not common for image models, checking the finish reason is good practice.
    if (candidate.finishReason && candidate.finishReason !== 'STOP' && candidate.finishReason !== 'MAX_TOKENS') {
      throw new Error(`Image generation stopped for an unexpected reason: ${candidate.finishReason}`);
    }

    for (const part of candidate.content?.parts || []) {
      if (part.inlineData) {
        return part.inlineData.data;
      }
    }

    // Check if there's a text response instead, which might contain an error or explanation.
    const textResponse = candidate.content?.parts
        ?.map(p => p.text)
        ?.filter(Boolean)
        ?.join(' ');
    
    if (textResponse) {
        throw new Error(`No image data found. The model responded with text: "${textResponse}"`);
    }

    throw new Error("No image data found in the API response, and no alternative explanation was provided.");

  } catch (error) {
    console.error("Error editing image with Gemini:", error);
    if (error instanceof Error) {
        throw new Error(`Failed to generate image: ${error.message}`);
    }
    throw new Error("An unknown error occurred while generating the image.");
  }
};
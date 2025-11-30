import { GoogleGenAI, Type, Schema } from "@google/genai";
import { AnalysisResult } from "../types";

const analysisSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    results: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          algorithmName: { type: Type.STRING },
          prediction: { type: Type.STRING, enum: ["Real", "Fake"] },
          confidence: { type: Type.NUMBER, description: "Confidence score integer between 0 and 100" },
          accuracy: { type: Type.NUMBER, description: "Simulated historical accuracy integer (0-100)" },
          processingTime: { type: Type.NUMBER, description: "Simulated processing time integer in milliseconds" },
          details: { type: Type.STRING, description: "Short technical reason for this specific model's output" },
        },
        required: ["algorithmName", "prediction", "confidence", "accuracy", "processingTime", "details"],
      },
    },
    summary: {
      type: Type.OBJECT,
      properties: {
        bestAlgorithm: { type: Type.STRING },
        explanation: { type: Type.STRING, description: "Why this algorithm is the most reliable for this specific image" },
      },
      required: ["bestAlgorithm", "explanation"],
    },
  },
  required: ["results", "summary"],
};

export const analyzeImage = async (base64Image: string, mimeType: string): Promise<AnalysisResult> => {
  // Initialize the client inside the function to ensure we access the latest environment variable
  // This is critical for environments where keys are injected at runtime.
  // Use the provided API key as a fallback for local development
  const apiKey = process.env.API_KEY || "AIzaSyC4VWigY_1LClewFQ0i3zaSLLsRl95RdvQ";
  
  if (!apiKey) {
    throw new Error("API_KEY is missing. Please check your environment variables.");
  }

  const ai = new GoogleGenAI({ apiKey: apiKey });

  try {
    const model = "gemini-2.5-flash";
    
    const prompt = `
      Analyze the attached image to detect if it is Real or Fake (AI-generated/manipulated).
      
      Act as a forensic image analysis system. You must simulate the output of three specific machine learning architectures analyzing this exact image:
      1. CNN (ResNet-50): Focuses on pixel-level artifacts and local texture patterns.
      2. EfficientNet-B3: Focuses on efficiency and scaling, often good at detecting overall structural anomalies.
      3. Vision Transformer (ViT): Focuses on global context and semantic inconsistencies using self-attention.

      For each model, provide:
      - A prediction (Must be exactly "Real" or "Fake").
      - A confidence score (Integer 0-100) for this specific inference.
      - A simulated accuracy score (Integer 0-100) representing the general reliability/accuracy of this architecture for this specific type of image content.
      - A simulated processing time (in ms). CNNs are usually fastest, ViTs slower but more context-aware.
      - A brief technical detail explaining why that specific architecture might see it that way (e.g., "ResNet detected checkerboard artifacts").

      Finally, determine which model performed "best" or is most trustworthy for this specific image and explain why.
    `;

    const response = await ai.models.generateContent({
      model: model,
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: mimeType,
              data: base64Image,
            },
          },
          {
            text: prompt,
          },
        ],
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: analysisSchema,
        temperature: 0.4, 
      },
    });

    const text = response.text;
    if (!text) {
      throw new Error("No response text received from Gemini.");
    }

    const data = JSON.parse(text) as AnalysisResult;
    return data;
  } catch (error) {
    console.error("Error analyzing image:", error);
    throw error;
  }
};
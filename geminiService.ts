
import { GoogleGenAI } from "@google/genai";
import { Project } from "../types";

export const getInvestmentAnalysis = async (project: Project): Promise<string> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
    const prompt = `
      As a world-class real estate investment consultant specialized in the UAE market, 
      provide a concise investment analysis for the following project:
      
      Project Name: ${project.name}
      Developer: ${project.developer}
      Location: ${project.area}, ${project.emirate}
      Starting Price: AED ${project.startingPrice.toLocaleString()}
      Price per sq ft: AED ${project.pricePerSqFt}
      Handover: ${project.handoverDate}
      Expected ROI: ${project.investmentMetrics.roi}%
      Expected Rental Yield: ${project.investmentMetrics.rentalYield}%
      
      Please analyze:
      1. Long-term vs Short-term suitability.
      2. Target demographic and why they would rent here.
      3. A realistic assessment of the area's growth potential (Dubai, Abu Dhabi, or RAK).
      4. One major risk and one major advantage for an international first-time buyer.
      
      Keep the tone professional, objective, and encouraging. Use bullet points.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        temperature: 0.7,
        topP: 0.95,
      }
    });

    return response.text || "Unable to generate analysis at this time.";
  } catch (error) {
    console.error("AI Analysis Error:", error);
    return "The AI consultant is currently unavailable. Please review the project metrics provided.";
  }
};


import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function generateManagementReport(efficiencyScore: number, excellenceScore: number): Promise<{ title: string; judgment: string; priorities: string[]; advice: string }> {
  const prompt = `Based on a 15-question strategic hospitality audit for BRASÃO BRAZILIAN STEAKHOUSE, the management chose "Operational Efficiency" ${efficiencyScore} times and "Guest Excellence" ${excellenceScore} times. 

  Create an "Executive Management Roadmap" summary. 
  The tone must be professional, high-stakes, and focused on luxury brand preservation.

  Generate a JSON response with the following fields:
  - "title": A strategic classification of the current leadership state.
  - "judgment": A concise 3-sentence analysis of the brand risk vs. reward.
  - "priorities": An array of 3 bullet-point "Key Strategic Priorities" for the next quarter.
  - "advice": A specific "Direct Action Advice" paragraph (3-4 sentences) that directly addresses the current score. 

  Advice context:
  - If score is 0-5: Address a "Brand Integrity Crisis" and focus on survival through quality.
  - If score is 6-10: Address "Operational Drift" and the risk of the "Boring Middle."
  - If score is 11-15: Address "Excellence Sustainment" and preventing complacency.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            judgment: { type: Type.STRING },
            priorities: { 
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            advice: { type: Type.STRING }
          },
          required: ["title", "judgment", "priorities", "advice"]
        }
      }
    });

    return JSON.parse(response.text);
  } catch (error) {
    console.error("Gemini Error:", error);
    const isLow = excellenceScore <= 5;
    const isMid = excellenceScore > 5 && excellenceScore < 11;
    
    return {
      title: isLow ? "Brand Integrity Crisis" : isMid ? "Operational Drift Warning" : "Elite Brand Stewardship",
      judgment: "Your current strategic balance indicates a focus on " + (isLow ? "aggressive cost-cutting" : isMid ? "inconsistent standards" : "premium guest value") + ". This directly impacts the Brasão legacy.",
      priorities: [
        isLow ? "Immediate Quality Audit of Meat Procurement" : "Standardization of Guest Greeting Protocols",
        isMid ? "Refinement of Gaucho Service Ratios" : "Elevation of Side Dish Freshness Standards",
        "Management Presence on the Dining Floor"
      ],
      advice: isLow 
        ? "CRITICAL REALIGNMENT REQUIRED: Your operation is currently optimized for margins over memories. This is a race to the bottom that destroys luxury brand equity. You must immediately pivot back to Prime-grade procurement and artisanal service ratios to justify your price point."
        : isMid 
        ? "STRATEGIC STABILIZATION NEEDED: You are caught in the 'deadly middle'—neither cheap enough to be a bargain nor elite enough to be a destination. Focus on eliminating batch-processing in the kitchen and restoring the high-touch feel."
        : "EXCELLENCE SUSTAINMENT: You are successfully navigating the elite path. The primary risk now is complacency. Ensure that your high standards are audited weekly to prevent 'standard creep' during high-volume shifts."
    };
  }
}

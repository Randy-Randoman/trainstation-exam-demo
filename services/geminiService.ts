import { GoogleGenAI, Type } from "@google/genai";
import { MatchReport, OnboardingTask } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const EXPERT_AVATARS = [
  "https://picsum.photos/200/200?random=1",
  "https://picsum.photos/200/200?random=2",
  "https://picsum.photos/200/200?random=3",
];

export const analyzeLabRequest = async (requestText: string): Promise<MatchReport> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `You are a high-end concierge matching service for elite technical experts. 
      Analyze the following request from a Lab (company) and generate a fictional "Match Report" for the best suited expert from your pool.
      
      Lab Request: "${requestText}"
      
      Create a fictional expert profile that perfectly fits this need.
      `,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: { type: Type.STRING, description: "A brief executive summary of why this match was made." },
            fitScore: { type: Type.NUMBER, description: "A score from 80 to 100 indicating fit." },
            expert: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING },
                name: { type: Type.STRING },
                title: { type: Type.STRING },
                specialty: { type: Type.STRING },
                verified: { type: Type.BOOLEAN },
                rating: { type: Type.NUMBER },
                hourlyRate: { type: Type.NUMBER },
                tags: { type: Type.ARRAY, items: { type: Type.STRING } },
                imageUrl: { type: Type.STRING },
              },
              required: ["name", "title", "specialty", "hourlyRate"],
            },
            reasoning: { type: Type.STRING, description: "Detailed reasoning on why this expert's specific background solves the lab's problem." }
          },
          required: ["summary", "fitScore", "expert", "reasoning"],
        }
      }
    });

    const data = JSON.parse(response.text || "{}") as MatchReport;
    
    // Inject a random realistic avatar since the model can't generate the URL reliably
    if (data.expert) {
        data.expert.imageUrl = EXPERT_AVATARS[Math.floor(Math.random() * EXPERT_AVATARS.length)];
        data.expert.verified = true;
    }
    
    return data;
  } catch (error) {
    console.error("Gemini Lab Analysis Error:", error);
    // Fallback data for demo stability
    return {
      summary: "AI Matching Service Temporarily Unavailable. Showing cached profile.",
      fitScore: 98,
      expert: {
        id: "exp-001",
        name: "Dr. Elena Vance",
        title: "Senior Neuro-Symbolic AI Researcher",
        specialty: "Cognitive Architectures",
        verified: true,
        rating: 4.9,
        hourlyRate: 350,
        tags: ["PhD", "Ex-DeepMind", "Published"],
        imageUrl: "https://picsum.photos/200/200?random=1"
      },
      reasoning: "Dr. Vance has extensive experience in the exact domain specified."
    };
  }
};

export const generateOnboardingTask = async (domain: string): Promise<OnboardingTask> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Generate a challenging, specialized scenario-based task for an expert in the field of: ${domain}.
      The task should test their reasoning capabilities and communication style. It should be answerable in a 2-minute video explanation.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            domain: { type: Type.STRING },
            scenario: { type: Type.STRING, description: "A real-world complex problem scenario." },
            instructions: { type: Type.STRING, description: "Specific instructions on what to address in their response." }
          }
        }
      }
    });
    
    return JSON.parse(response.text || "{}") as OnboardingTask;
  } catch (error) {
     return {
         domain,
         scenario: "System is experiencing high load. Please describe a complex project you led recently.",
         instructions: "Focus on the technical challenges and how you overcame them."
     };
  }
};

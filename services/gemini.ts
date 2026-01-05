
import { GoogleGenAI, Type, Chat } from "@google/genai";
import { Solution, ProblemAnalysis, ActionPlan } from "../types";

const getLanguageName = (code: string) => {
  const languages: Record<string, string> = {
    'en': 'English',
    'es': 'Spanish',
    'fr': 'French',
    'de': 'German',
    'zh': 'Chinese',
    'hi': 'Hindi'
  };
  return languages[code] || 'English';
};

export async function analyzeProblem(problemDescription: string, lang: string = 'en'): Promise<ProblemAnalysis> {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const language = getLanguageName(lang);
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Analyze the following global challenge and extract key structural information. Respond in ${language}: "${problemDescription}"`,
    config: {
      thinkingConfig: { thinkingBudget: 0 },
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          category: { type: Type.STRING },
          affectedPopulation: { type: Type.STRING },
          geographicScope: { type: Type.STRING },
          rootCauses: { type: Type.ARRAY, items: { type: Type.STRING } },
          constraints: { type: Type.ARRAY, items: { type: Type.STRING } },
        },
        required: ["category", "affectedPopulation", "geographicScope", "rootCauses", "constraints"]
      }
    }
  });

  return JSON.parse(response.text);
}

export async function findSolutions(problem: string, analysis: ProblemAnalysis, lang: string = 'en'): Promise<{ solutions: Solution[], sources: any[] }> {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const language = getLanguageName(lang);
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Act as a high-speed R&D strategist. 
    Problem: "${problem}" 
    Context: ${JSON.stringify(analysis)}

    TASK: Propose 3-5 evolved, high-impact interventions. 
    Respond in ${language}. Explain the improvement over existing methods briefly.`,
    config: {
      thinkingConfig: { thinkingBudget: 0 },
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          solutions: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING },
                name: { type: Type.STRING },
                effectiveness: { type: Type.STRING },
                cost: { type: Type.STRING },
                evidenceQuality: { type: Type.STRING },
                geographicSuccess: { type: Type.STRING },
                timeframe: { type: Type.STRING },
                summary: { type: Type.STRING },
                innovationReasoning: { type: Type.STRING },
                precursorInterventions: { type: Type.ARRAY, items: { type: Type.STRING } }
              },
              required: ["id", "name", "effectiveness", "cost", "evidenceQuality", "summary", "innovationReasoning", "precursorInterventions"]
            }
          }
        },
        required: ["solutions"]
      }
    }
  });

  const text = response.text;
  const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];

  return {
    solutions: JSON.parse(text).solutions,
    sources: groundingChunks
  };
}

export function startSolutionChat(solution: Solution, problem: string, lang: string = 'en'): Chat {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const language = getLanguageName(lang);
  return ai.chats.create({
    model: 'gemini-3-flash-preview',
    config: {
      systemInstruction: `You are a world-class strategist and implementation engineer for global development. 
      Intervention: "${solution.name}".
      Problem: ${problem}.
      Always respond in ${language}.
      
      GOAL: Help understand implementation/scaling. 
      FORMATTING: Use clear, simple Markdown. Keep responses readable and concise.`,
    },
  });
}

export async function refineActionPlan(solution: Solution, currentPlan: ActionPlan, history: any[], lang: string = 'en'): Promise<ActionPlan> {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const language = getLanguageName(lang);
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Refine the implementation roadmap for: "${solution.name}".
    ORIGINAL PLAN: ${JSON.stringify(currentPlan)}
    DISCUSSION HISTORY: ${JSON.stringify(history)}
    Respond in ${language}. Output updated JSON ActionPlan.`,
    config: {
      thinkingConfig: { thinkingBudget: 0 },
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          phases: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                duration: { type: Type.STRING },
                tasks: { type: Type.ARRAY, items: { type: Type.STRING } }
              },
              required: ["title", "duration", "tasks"]
            }
          },
          resources: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                item: { type: Type.STRING },
                estimatedCost: { type: Type.STRING }
              }
            }
          },
          partners: { type: Type.ARRAY, items: { type: Type.STRING } }
        },
        required: ["title", "phases", "resources", "partners"]
      }
    }
  });

  return JSON.parse(response.text);
}

export async function generateActionPlan(solution: Solution, context: string, lang: string = 'en'): Promise<ActionPlan> {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const language = getLanguageName(lang);
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Generate a detailed implementation roadmap for: "${solution.name}" 
    Context: "${context}". Respond in ${language}.`,
    config: {
      thinkingConfig: { thinkingBudget: 0 },
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          phases: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                duration: { type: Type.STRING },
                tasks: { type: Type.ARRAY, items: { type: Type.STRING } }
              },
              required: ["title", "duration", "tasks"]
            }
          },
          resources: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                item: { type: Type.STRING },
                estimatedCost: { type: Type.STRING }
              }
            }
          },
          partners: { type: Type.ARRAY, items: { type: Type.STRING } }
        },
        required: ["title", "phases", "resources", "partners"]
      }
    }
  });

  return JSON.parse(response.text);
}

export async function searchLibrary(query: string, lang: string = 'en') {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const language = getLanguageName(lang);
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Provide 5 high-impact publications for: "${query}". Respond in ${language}.`,
    config: {
      thinkingConfig: { thinkingBudget: 0 },
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          papers: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                source: { type: Type.STRING },
                year: { type: Type.STRING },
                abstract: { type: Type.STRING },
                impactFactor: { type: Type.STRING },
                url: { type: Type.STRING }
              }
            }
          }
        }
      }
    }
  });
  return JSON.parse(response.text).papers;
}

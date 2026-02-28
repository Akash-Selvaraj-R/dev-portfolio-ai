import { GoogleGenerativeAI, GenerationConfig } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

export interface AnalysisResult {
    summary: string;
    skills: string[];
    badges: string[];
}

const generationConfig: GenerationConfig = {
    temperature: 0.7,
    topP: 0.8,
    topK: 40,
    maxOutputTokens: 1024,
};

export async function generatePortfolioData(repoData: any): Promise<AnalysisResult> {
    const model = genAI.getGenerativeModel({
        model: "gemini-1.5-flash",
        generationConfig
    });

    const prompt = `
    Analyze this GitHub repository data and generate a professional developer portfolio entry.
    Data: ${JSON.stringify(repoData)}

    Rules:
    1. Provide a concise, impactful 2-sentence summary.
    2. List 3-5 technical skills used.
    3. Invent 3 creative "Developer Badges" based on the tech stack.

    YOU MUST RESPOND ONLY IN VALID JSON FORMAT:
    {
      "summary": "Impactful summary here...",
      "skills": ["Skill1", "Skill2"],
      "badges": ["Badge1", "Badge2", "Badge3"]
    }
    `;

    try {
        const result = await model.generateContent(prompt);
        const text = result.response.text();

        // Robust extraction of JSON from response
        const jsonMatch = text.match(/\{[\s\S]*\}/);
        if (!jsonMatch) {
            throw new Error("No JSON found in AI response");
        }

        const jsonStr = jsonMatch[0];
        return JSON.parse(jsonStr) as AnalysisResult;
    } catch (error: any) {
        console.error("Gemini API Error Detail:", error?.message || error);
        return {
            summary: "Highly collaborative project focused on building robust and scalable solutions using modern development practices.",
            skills: repoData.language ? [repoData.language] : ["TypeScript", "Development"],
            badges: ["Code Architect", "Feature Lead", "Alpha Contributor"],
        };
    }
}

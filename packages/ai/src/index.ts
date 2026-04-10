export type AIProvider = "openai" | "gemini";

export interface AIClient {
  summarizeJob(input: { title: string; company: string; description: string }): Promise<string>;
  scoreFit(input: { resume: string; jobDescription: string; skills: string[] }): Promise<{ score: number; explanation: string; gaps: string[] }>;
  rewriteQuery(query: string): Promise<string[]>;
}

const mockLatency = async () => new Promise((resolve) => setTimeout(resolve, 80));

class OpenAIMockClient implements AIClient {
  async summarizeJob(input: { title: string; company: string; description: string }): Promise<string> {
    await mockLatency();
    return `${input.title} at ${input.company}: high-impact remote role with strong ownership and async collaboration culture.`;
  }

  async scoreFit(input: { resume: string; jobDescription: string; skills: string[] }) {
    await mockLatency();
    const score = Math.min(96, 68 + input.skills.length * 4);
    return {
      score,
      explanation: "Strong overlap in distributed systems, product ownership, and remote collaboration signals.",
      gaps: ["Domain-specific compliance", "Public speaking"]
    };
  }

  async rewriteQuery(query: string): Promise<string[]> {
    await mockLatency();
    return [query, `remote ${query}`, `${query} worldwide async`];
  }
}

class GeminiMockClient extends OpenAIMockClient {}

export function getAIClient(provider: AIProvider): AIClient {
  return provider === "gemini" ? new GeminiMockClient() : new OpenAIMockClient();
}

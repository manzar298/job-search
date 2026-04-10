import { getAIClient } from "@career-one-stop/ai";

const client = getAIClient("openai");

export async function generateJobSummary(title: string, company: string, description: string) {
  return client.summarizeJob({ title, company, description });
}

export async function evaluateCandidateFit(resume: string, jobDescription: string, skills: string[]) {
  return client.scoreFit({ resume, jobDescription, skills });
}

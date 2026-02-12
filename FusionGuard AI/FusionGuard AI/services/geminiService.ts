
import { Severity, ModerationResult } from "../types";

const OPENROUTER_API_KEY = import.meta.env.VITE_OPENROUTER_API_KEY || "";
const OPENROUTER_BASE_URL = "https://openrouter.ai/api/v1";

export const analyzeTamilContent = async (text: string): Promise<ModerationResult> => {
  try {
    const response = await fetch(`${OPENROUTER_BASE_URL}/chat/completions`, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${OPENROUTER_API_KEY}`,
        "Content-Type": "application/json",
        "HTTP-Referer": "https://your-app.com", // Optional
        "X-Title": "Tamil Guard" // Optional
      },
      body: JSON.stringify({
        model: "google/gemini-2.0-flash-001",
        messages: [
          {
            role: "system",
            content: `You are an expert Tamil content moderator. Analyze the text for hate speech, toxicity, and emotion. Return a JSON object matching the following schema:
{
  "hateScore": number (0-100),
  "emotion": string,
  "severity": "LOW" | "MEDIUM" | "HIGH",
  "confidence": number (0-1),
  "explanation": string,
  "isFlagged": boolean
}`
          },
          {
            role: "user",
            content: `Analyze the following Tamil text for moderation: "${text}"`
          }
        ],
        response_format: { type: "json_object" }
      })
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("OpenRouter API error response:", errorText);
      throw new Error(`OpenRouter API error: ${response.status} ${response.statusText} - ${errorText}`);
    }

    const data = await response.json();
    const result = JSON.parse(data.choices[0].message.content);
    return result as ModerationResult;
  } catch (error) {
    console.error("Gemini analysis error:", error);
    // Return a mock result if API fails or is not configured
    return {
      hateScore: 15,
      emotion: "Neutral",
      severity: Severity.LOW,
      confidence: 0.95,
      explanation: "Analysis failed, showing baseline fallback.",
      isFlagged: false
    };
  }
};

// src/services/aiService.js
import cohere from "cohere-ai";

// Initialize Cohere client with API key from .env
const apiKey = import.meta.env.VITE_COHERE_API_KEY;

if (!apiKey) {
  console.error(
    "❌ Missing Cohere API key! Add VITE_COHERE_API_KEY to your .env file."
  );
}

cohere.init(apiKey);

export const aiService = {
  /**
   * Generate a project description based on the title
   * @param {string} title - The project title
   * @returns {Promise<string>}
   */
  async generateDescription(title) {
    try {
      const response = await cohere.generate({
        model: "command-xlarge-nightly",
        prompt: `You are helping write project descriptions for a coding showcase.
Project Title: ${title}
Generate a short but clear description of this project (2–3 sentences).`,
        max_tokens: 100,
        temperature: 0.7,
      });

      return response.generations[0].text.trim();
    } catch (error) {
      console.error("❌ Error generating description:", error);
      throw error;
    }
  },

  /**
   * Extract tech stack (languages, frameworks, tools) from description
   * @param {string} description - The project description
   * @returns {Promise<string[]>}
   */
  async extractTechStack(description) {
    try {
      const response = await cohere.generate({
        model: "command-xlarge-nightly",
        prompt: `You are extracting programming technologies and frameworks from project descriptions.
Description: "${description}"
Return a JSON array of technologies mentioned (e.g. ["React", "Node.js", "MongoDB"]).`,
        max_tokens: 60,
        temperature: 0.3,
      });

      const rawText = response.generations[0].text.trim();

      // Try safe JSON parse
      try {
        const parsed = JSON.parse(rawText);
        if (Array.isArray(parsed)) {
          return parsed.map((t) => t.trim());
        }
      } catch {
        // fallback: split by commas
      }

      return rawText
        .replace(/[\[\]"]+/g, "")
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean);
    } catch (error) {
      console.error("❌ Error extracting tech stack:", error);
      throw error;
    }
  },
};

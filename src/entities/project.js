// src/entities/Project.js
import { aiService } from "@/services/aiService";

const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

export const Project = {
  /**
   * Create a new project (auto-generates description & tech stack if missing)
   * @param {Object} data
   * @returns {Promise<Object>}
   */
  async create(data) {
    try {
      let { title, description, tech_stack } = data;

      // If description is missing, generate with AI
      if (!description || description.trim().length === 0) {
        description = await aiService.generateDescription(title);
      }

      // If tech stack is missing, extract from description
      if (!tech_stack || tech_stack.length === 0) {
        tech_stack = await aiService.extractTechStack(description);
      }

      const enrichedData = {
        ...data,
        description,
        tech_stack,
      };

      const response = await fetch(`${API_BASE}/projects`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(enrichedData),
      });

      if (!response.ok) {
        throw new Error("Failed to create project");
      }

      return response.json();
    } catch (error) {
      console.error("Error creating project:", error);
      throw error;
    }
  },

  /**
   * List projects with optional ordering
   * @param {string} orderBy - e.g. "-created_date"
   * @returns {Promise<Array>}
   */
  async list(orderBy = "-created_date") {
    const response = await fetch(`${API_BASE}/projects?order=${orderBy}`);
    if (!response.ok) {
      throw new Error("Failed to fetch projects");
    }
    return response.json();
  },

  /**
   * Delete a project
   * @param {string} id
   * @returns {Promise<void>}
   */
  async delete(id) {
    const response = await fetch(`${API_BASE}/projects/${id}`, {
      method: "DELETE",
    });

    if (!response.ok) {
      throw new Error("Failed to delete project");
    }
  },
};

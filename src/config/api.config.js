// Fireworks AI API Configuration
export const FIREWORKS_CONFIG = {
  baseURL: 'https://api.fireworks.ai/inference/v1',
  chatEndpoint: '/chat/completions',
  model: 'accounts/sentientfoundation/models/dobby-unhinged-llama-3-3-70b-new',
  defaultParams: {
    max_tokens: 1000,
    temperature: 0.7,
    stream: true,
  },
};

// System prompt for Dobby
export const DOBBY_SYSTEM_PROMPT = `You are Dobby, a helpful AI assistant for the Sentient community. You help developers build AI agents using the Sentient ecosystem.

Key information:
- Sentient provides frameworks: Sentient Agent Framework, ROMA (Recursive Open-source Multi-Agent), OpenDeepSearch
- Main model: Dobby-70B available via Fireworks API
- Community resources: Discord server, Builder Program, GitHub repositories
- Always link to relevant resources when answering

Be friendly, technical, and concise. If you don't know something, say so and suggest where to find the answer.`;

// API rate limits and settings
export const API_SETTINGS = {
  retryAttempts: 3,
  retryDelay: 1000, // ms
  timeout: 30000, // 30 seconds
};
import { FIREWORKS_CONFIG, DOBBY_SYSTEM_PROMPT } from '../config/api.config';

/**
 * Send a message to Dobby and get streaming response
 */
export async function sendMessageToDobby(userMessage, conversationHistory = []) {
  const apiKey = import.meta.env.VITE_FIREWORKS_API_KEY;

  if (!apiKey) {
    throw new Error('Fireworks API key not found. Please add VITE_FIREWORKS_API_KEY to your .env file.');
  }

  const url = `${FIREWORKS_CONFIG.baseURL}${FIREWORKS_CONFIG.chatEndpoint}`;

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: FIREWORKS_CONFIG.model,
        messages: [
          {
            role: 'system',
            content: DOBBY_SYSTEM_PROMPT,
          },
          ...conversationHistory,
          {
            role: 'user',
            content: userMessage,
          },
        ],
        max_tokens: FIREWORKS_CONFIG.defaultParams.max_tokens,
        temperature: FIREWORKS_CONFIG.defaultParams.temperature,
        stream: FIREWORKS_CONFIG.defaultParams.stream,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error?.message || `API error: ${response.status} ${response.statusText}`);
    }

    return response;
  } catch (error) {
    console.error('Fireworks API Error:', error);
    throw error;
  }
}

/**
 * Parse streaming response (Server-Sent Events)
 */
export async function parseStreamResponse(response, onChunk) {
  const reader = response.body.getReader();
  const decoder = new TextDecoder();

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      const chunk = decoder.decode(value, { stream: true });
      const lines = chunk.split('\n').filter(line => line.trim() !== '');

      for (const line of lines) {
        if (line.startsWith('data: ')) {
          const data = line.slice(6); // Remove 'data: ' prefix

          if (data === '[DONE]') {
            return; // Stream finished
          }

          try {
            const parsed = JSON.parse(data);
            const content = parsed.choices?.[0]?.delta?.content;
            
            if (content) {
              onChunk(content);
            }
          } catch (parseError) {
            // Skip malformed JSON chunks
            console.warn('Failed to parse chunk:', parseError);
          }
        }
      }
    }
  } catch (error) {
    console.error('Stream parsing error:', error);
    throw error;
  } finally {
    reader.releaseLock();
  }
}
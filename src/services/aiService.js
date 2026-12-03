/**
 * Saarthi AI Service
 * Connects frontend to server-side /api/chat endpoint with bilingual English/Hindi support,
 * conversation memory, Gemini Generative AI model integration, and deterministic safety layer.
 */

import { generateConversationalResponse } from './conversationEngine';

const API_ORIGIN = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '');

export async function sendChatMessageToAI(message, history = [], userContext = {}, language = 'auto') {
  try {
    const response = await fetch(`${API_ORIGIN}/api/chat`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        message,
        history: history.slice(-10).map(h => ({
          sender: h.sender,
          text: h.text,
          time: h.time
        })),
        context: {
          name: userContext.name || 'Caregiver',
          age: userContext.age || 62,
          role: userContext.role || 'Caregiver',
          conditions: userContext.conditions || 'Mild knee/back stiffness',
          sleep: userContext.sleep || '6h 45m',
          steps: userContext.steps || '3,850',
          burnoutScore: userContext.burnoutScore || 'Moderate (43/100)',
          healthDebt: userContext.healthDebt || '44%',
          medications: userContext.medications || [],
        },
        language,
      }),
    });

    if (!response.ok) {
      throw new Error(`AI server status: ${response.status}`);
    }

    const data = await response.json();
    return {
      reply: data.reply,
      exerciseLink: data.exerciseLink || null,
      activityAction: data.activityAction || null,
      source: data.source || 'gemini',
      language: data.language || 'en',
      success: true
    };
  } catch (error) {
    console.warn('Backend /api/chat fetch error, using local fallback companion generator:', error);
    // Local generator with full conversational reasoning and safety
    const res = generateConversationalResponse(message, history, userContext, language);
    return {
      reply: res.reply,
      exerciseLink: res.exerciseLink || null,
      activityAction: res.activityAction || null,
      source: 'fallback',
      language: res.language || 'en',
      success: true
    };
  }
}

import { Handler } from '@netlify/functions';

const ANTHROPIC_API_URL = 'https://api.anthropic.com/v1/messages';
const ANTHROPIC_API_KEY = process.env.ANTHROPIC_API_KEY;
const ANTHROPIC_VERSION = '2023-06-01';
const MODEL = 'claude-opus-4-1-20250805';

interface MentorRequest {
  system: string;
  userMessage: string;
  sessionType: 'daily' | 'weekly' | 'chat';
}

interface MentorResponse {
  success: boolean;
  response?: string;
  error?: string;
}

const handler: Handler = async (event, context) => {
  // Only allow POST requests
  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      body: JSON.stringify({ error: 'Method not allowed' }),
    };
  }

  // Parse request body
  let requestBody: MentorRequest;
  try {
    requestBody = JSON.parse(event.body || '{}');
  } catch (error) {
    return {
      statusCode: 400,
      body: JSON.stringify({ error: 'Invalid JSON body' }),
    };
  }

  const { system, userMessage, sessionType } = requestBody;

  if (!system || !userMessage) {
    return {
      statusCode: 400,
      body: JSON.stringify({ error: 'Missing required fields: system, userMessage' }),
    };
  }

  if (!ANTHROPIC_API_KEY) {
    console.error('ANTHROPIC_API_KEY is not set');
    return {
      statusCode: 500,
      body: JSON.stringify({ error: 'API key not configured' }),
    };
  }

  try {
    const response = await fetch(ANTHROPIC_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': ANTHROPIC_API_KEY,
        'anthropic-version': ANTHROPIC_VERSION,
      },
      body: JSON.stringify({
        model: MODEL,
        max_tokens: 1024,
        system,
        messages: [
          {
            role: 'user',
            content: userMessage,
          },
        ],
      }),
    });

    if (!response.ok) {
      const error = await response.json();
      console.error('Anthropic API error:', error);
      return {
        statusCode: response.status,
        body: JSON.stringify({
          success: false,
          error: error.error?.message || 'Failed to generate response',
        } as MentorResponse),
      };
    }

    const data = await response.json();
    const mentorResponse = data.content[0]?.text || '';

    return {
      statusCode: 200,
      body: JSON.stringify({
        success: true,
        response: mentorResponse,
      } as MentorResponse),
    };
  } catch (error) {
    console.error('Netlify function error:', error);
    return {
      statusCode: 500,
      body: JSON.stringify({
        success: false,
        error: 'Internal server error',
      } as MentorResponse),
    };
  }
};

export { handler };

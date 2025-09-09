// aiGlossary.js
// Utility to extract glossary terms and definitions using AI API (Groq/OpenAI/HuggingFace)

// Example: getGlossaryTerms(noteContent)
// Returns: [{ term: 'React', definition: 'A JavaScript library for building UIs.' }, ...]

export async function getGlossaryTerms(noteContent) {
  // Replace with your AI API endpoint and key
  const API_URL = 'https://api.openai.com/v1/chat/completions';
  const API_KEY = process.env.REACT_APP_OPENAI_API_KEY;

  // Check if API key is available
  if (!API_KEY) {
    console.error('OpenAI API key not found. Please check your .env file.');
    throw new Error('API key not configured. Add REACT_APP_OPENAI_API_KEY to your .env file.');
  }

  const prompt = `Extract key terms from the following note and provide a short definition for each term. Return as a JSON array of objects with 'term' and 'definition'.\n\nNote:\n${noteContent}`;

  const body = {
    model: 'gpt-3.5-turbo',
    messages: [
      { role: 'system', content: 'You are a helpful assistant.' },
      { role: 'user', content: prompt }
    ],
    max_tokens: 300
  };

  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${API_KEY}`
      },
      body: JSON.stringify(body)
    });
    const data = await response.json();
    // Parse glossary from AI response
    const text = data.choices?.[0]?.message?.content;
    // Try to parse JSON from response
    try {
      return JSON.parse(text);
    } catch (e) {
      // Fallback: extract terms manually if JSON parse fails
      return [];
    }
  } catch (error) {
    console.error('AI glossary extraction failed:', error);
    // Throw the error with more details
    throw new Error(`Failed to fetch glossary terms: ${error.message}`);
  }
}

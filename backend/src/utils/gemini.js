import { GoogleGenerativeAI } from '@google/generative-ai';

let client;
function getClient() {
  if (!client) {
    client = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
  }
  return client;
}

export async function generateSummary(content) {
  const genAI = getClient();
  const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
  const prompt = `Summarize the following knowledge article in 3-5 concise bullet points. Keep it objective and clear.\n\n${content}`;
  const result = await model.generateContent(prompt);
  const text = result.response.text();
  return text.trim();
}



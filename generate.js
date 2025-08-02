import { OpenAI } from 'openai';

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export default async function handler(req, res) {
  const { name, designation, doj } = req.body;
  const prompt = `Draft a formal appointment letter for ${name} as ${designation} joining on ${doj}.`;

  const chat = await openai.chat.completions.create({
    messages: [{ role: 'user', content: prompt }],
    model: 'gpt-4'
  });

  const letter = chat.choices[0].message.content;
  res.status(200).json({ letter });
}
export default async function handler(req, res) {
  const { query } = req.query;

  if (!process.env.OPENAI_API_KEY) {
    return res.status(500).json({ error: "No API key set" });
  }

  const prompt = `Write a viral social media hook about: ${query}`;

  const response = await fetch("https://api.openai.com/v1/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
    },
    body: JSON.stringify({
      model: "text-davinci-003",
      prompt,
      max_tokens: 50,
    }),
  });

  const data = await response.json();
  res.status(200).json({ hook: data.choices[0].text.trim() });
}
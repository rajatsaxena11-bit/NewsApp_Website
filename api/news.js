export default async function handler(req, res) {
  const { q = "india", page = 1, language = "en" } = req.query;

  const url = `https://newsapi.org/v2/everything?q=${q}&language=${language}&page=${page}&pageSize=24&sortBy=publishedAt&apiKey=${process.env.VITE_NEWS_API_KEY}`;

  try {
    const response = await fetch(url);
    const data = await response.json();
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch news" });
  }
}

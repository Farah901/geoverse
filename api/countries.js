export default async function handler(req, res) {
  const key = process.env.REST_COUNTRIES_API_KEY;

  if (!key) {
    return res.status(500).json({ error: 'API key is not configured on Vercel.' });
  }

  try {
    const incoming = new URL(req.url, 'http://localhost');
    const limit = Math.min(100, Math.max(1, Number(incoming.searchParams.get('limit')) || 100));
    const offset = Math.max(0, Number(incoming.searchParams.get('offset')) || 0);
    const fields = 'names.common,capitals,flag.url_png,region,population,currencies,languages';

    const params = new URLSearchParams({
      limit: String(limit),
      offset: String(offset),
      response_fields: fields
    });

    const upstream = await fetch(
      `https://api.restcountries.com/countries/v5?${params}`,
      { headers: { Authorization: `Bearer ${key}` } }
    );

    const data = await upstream.json();
    return res.status(upstream.status).json(data);
  } catch (error) {
    return res.status(502).json({ error: 'Could not reach the country API.' });
  }
}

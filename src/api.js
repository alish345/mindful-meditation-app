// External API integration: motivational quotes from the DummyJSON Quotes API.
// Docs: https://dummyjson.com/docs/quotes
const BASE_URL = 'https://dummyjson.com/quotes';

export async function fetchQuote() {
  const response = await fetch(`${BASE_URL}/random`);
  if (!response.ok) {
    console.error('Error fetching quote:', response.status);
    throw new Error(`Request failed with status ${response.status}`);
  }
  const data = await response.json();
  return { id: data.id, text: data.quote, author: data.author };
}

export async function fetchQuotes({ limit = 15, skip = 0 } = {}) {
  const response = await fetch(`${BASE_URL}?limit=${limit}&skip=${skip}`);
  if (!response.ok) {
    console.error('Error fetching quotes:', response.status);
    throw new Error(`Request failed with status ${response.status}`);
  }
  const data = await response.json();
  return {
    total: data.total,
    quotes: data.quotes.map((item) => ({ id: item.id, text: item.quote, author: item.author })),
  };
}


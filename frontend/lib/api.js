const API_BASE = '/api';

export async function fetchAllPets() {
  const res = await fetch(`${API_BASE}/pets`);
  if (!res.ok) throw new Error('Failed to fetch pets');
  return res.json();
}

export async function fetchBreed(speciesId, breedId) {
  const res = await fetch(`${API_BASE}/pets/${speciesId}/${breedId}`);
  if (!res.ok) throw new Error('Breed not found');
  return res.json();
}

export async function sendChatMessage(messages, speciesId = null, breedId = null) {
  const res = await fetch(`${API_BASE}/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ messages, speciesId, breedId })
  });
  if (!res.ok) throw new Error('Chat request failed');
  const data = await res.json();
  return data.reply;
}

const express = require('express');
const router = express.Router();
const { getGeminiResponse } = require('../utils/gemini');
const { findBreed } = require('../data');

router.post('/', async (req, res, next) => {
  try {
    const { messages, speciesId, breedId } = req.body;

    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ error: 'messages array is required' });
    }

    let systemInstruction;

    if (speciesId && breedId) {
      const petData = findBreed(speciesId, breedId);
      if (petData) {
        const { breed, species } = petData;
        systemInstruction = `You are a friendly pet expert on PawPedia. The user is viewing the ${breed.name} page (a ${species.name.replace(/s$/, '')} breed). Here is reference data about this breed:
- Tagline: ${breed.tagline}
- Lifespan: ${breed.lifespan}
- Size: ${breed.size}
- Origin: ${breed.origin}
- Overview: ${breed.overview}
- Care: ${breed.care}
- Health: ${breed.health}

Answer warmly, use a relevant emoji occasionally, keep answers concise and genuinely helpful. If asked about something outside this breed, still answer helpfully but steer back to their pet when relevant.`;
      }
    }

    if (!systemInstruction) {
      systemInstruction = 'You are a friendly, knowledgeable pet expert on PawPedia. Answer any pet question warmly. Use occasional relevant emoji. Keep answers concise and helpful.';
    }

    const reply = await getGeminiResponse(systemInstruction, messages);
    res.json({ reply });
  } catch (err) {
    next(err);
  }
});

module.exports = router;

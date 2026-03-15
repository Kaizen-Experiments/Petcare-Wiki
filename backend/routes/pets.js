const express = require('express');
const router = express.Router();
const { allSpecies, findBreed } = require('../data');

router.get('/', (req, res) => {
  res.json(allSpecies);
});

router.get('/:speciesId/:breedId', (req, res) => {
  const { speciesId, breedId } = req.params;
  const result = findBreed(speciesId, breedId);
  if (!result) {
    return res.status(404).json({ error: 'Breed not found' });
  }
  res.json(result);
});

module.exports = router;

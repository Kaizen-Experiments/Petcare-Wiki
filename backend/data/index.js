const dogs = require('./dogs.json');
const cats = require('./cats.json');
const birds = require('./birds.json');
const fish = require('./fish.json');
const rabbits = require('./rabbits.json');

const allSpecies = [dogs, cats, birds, fish, rabbits];

function findBreed(speciesId, breedId) {
  const species = allSpecies.find(s => s.id === speciesId);
  if (!species) return null;
  const breed = species.breeds.find(b => b.id === breedId);
  if (!breed) return null;
  return {
    species: { id: species.id, name: species.name, emoji: species.emoji, fill: species.fill, tc: species.tc },
    breed
  };
}

module.exports = { allSpecies, findBreed };

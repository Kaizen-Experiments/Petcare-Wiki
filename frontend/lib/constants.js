export const SPECIES_COLORS = {
  dogs:    { bg: '#FAEEDA', text: '#412402' },
  cats:    { bg: '#E1F5EE', text: '#04342C' },
  birds:   { bg: '#E6F1FB', text: '#042C53' },
  fish:    { bg: '#EEEDFE', text: '#26215C' },
  rabbits: { bg: '#FCEBEB', text: '#501313' }
};

export const GENERAL_SUGGESTIONS = [
  'Best dog for apartments?',
  'How long do cats live?',
  'Good starter fish?'
];

export function getBreedSuggestions(breedName) {
  return [
    `What do ${breedName}s eat?`,
    `How do I care for a ${breedName}?`,
    `Common health issues?`
  ];
}

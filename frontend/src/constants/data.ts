export interface Character {
  id: string;
  name: string;
  emoji: string;
  backgroundColor: string;
}

export interface Scenery {
  id: string;
  name: string;
  emoji: string;
  imageUrl: string;
  backgroundColor: string;
}

export const CHARACTERS: Character[] = [
  { id: 'char_girl', name: 'Menina Aventureira', emoji: '👧', backgroundColor: '#FF6B9D' },
  { id: 'char_boy', name: 'Menino Astronauta', emoji: '👦', backgroundColor: '#3B82F6' },
  { id: 'char_princess', name: 'Princesa', emoji: '👸', backgroundColor: '#A855F7' },
  { id: 'char_robot', name: 'Robô Amigo', emoji: '🤖', backgroundColor: '#6B7280' },
  { id: 'char_lion', name: 'Leão Valente', emoji: '🦁', backgroundColor: '#F59E0B' },
  { id: 'char_cat', name: 'Gato Mágico', emoji: '🐱', backgroundColor: '#10B981' },
];

export const SCENERIES: Scenery[] = [
  {
    id: 'scene_forest',
    name: 'Floresta Encantada',
    emoji: '🌳',
    imageUrl: 'https://images.unsplash.com/photo-1707362027747-5e91b50697b9?w=600&h=400&fit=crop',
    backgroundColor: '#22C55E',
  },
  {
    id: 'scene_beach',
    name: 'Praia Tropical',
    emoji: '🏖️',
    imageUrl: 'https://images.unsplash.com/photo-1769610352897-48d168c4acf8?w=600&h=400&fit=crop',
    backgroundColor: '#06B6D4',
  },
  {
    id: 'scene_castle',
    name: 'Castelo Mágico',
    emoji: '🏰',
    imageUrl: 'https://images.unsplash.com/photo-1649603645194-cc41325dd8d9?w=600&h=400&fit=crop',
    backgroundColor: '#8B5CF6',
  },
  {
    id: 'scene_mountain',
    name: 'Montanha Misteriosa',
    emoji: '🏔️',
    imageUrl: 'https://images.unsplash.com/photo-1660387782558-421c7ff8ddab?w=600&h=400&fit=crop',
    backgroundColor: '#F97316',
  },
  {
    id: 'scene_park',
    name: 'Parque Divertido',
    emoji: '🎪',
    imageUrl: 'https://images.unsplash.com/photo-1649223082501-3696e9c76983?w=600&h=400&fit=crop',
    backgroundColor: '#EF4444',
  },
  {
    id: 'scene_lake',
    name: 'Lago Tranquilo',
    emoji: '🌅',
    imageUrl: 'https://images.unsplash.com/photo-1741441253375-b5f1ab2a293e?w=600&h=400&fit=crop',
    backgroundColor: '#0EA5E9',
  },
];

export const TRANSITION_WORDS = {
  act1: [
    'Um dia...',
    'Era uma vez...',
    'Certo dia...',
    'Numa manhã...',
    'Há muito tempo...',
  ],
  act2: [
    'De repente...',
    'Mas então...',
    'Porém...',
    'Até que...',
    'Aconteceu que...',
  ],
  act3: [
    'No final...',
    'E assim...',
    'Finalmente...',
    'E foram felizes...',
    'Então...',
  ],
};

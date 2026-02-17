export interface Stamp {
  id: string;
  name: string;
  preview: string;
  full: string;
}

export const stamps: Stamp[] = [
  {
    id: 'stamp-eagle',
    name: 'Eagle',
    preview: 'linear-gradient(135deg, #c41e3a 0%, #8b0000 100%)',
    full: 'linear-gradient(135deg, #c41e3a 0%, #8b0000 100%)'
  },
  {
    id: 'stamp-flag',
    name: 'Flag',
    preview: 'linear-gradient(135deg, #1e4d8c 0%, #0a2463 100%)',
    full: 'linear-gradient(135deg, #1e4d8c 0%, #0a2463 100%)'
  },
  {
    id: 'stamp-flower',
    name: 'Flower',
    preview: 'linear-gradient(135deg, #228b22 0%, #006400 100%)',
    full: 'linear-gradient(135deg, #228b22 0%, #006400 100%)'
  },
  {
    id: 'stamp-crown',
    name: 'Crown',
    preview: 'linear-gradient(135deg, #daa520 0%, #b8860b 100%)',
    full: 'linear-gradient(135deg, #daa520 0%, #b8860b 100%)'
  },
  {
    id: 'stamp-dove',
    name: 'Dove',
    preview: 'linear-gradient(135deg, #f5f5dc 0%, #e8e4c4 100%)',
    full: 'linear-gradient(135deg, #f5f5dc 0%, #e8e4c4 100%)'
  },
  {
    id: 'stamp-star',
    name: 'Star',
    preview: 'linear-gradient(135deg, #4169e1 0%, #191970 100%)',
    full: 'linear-gradient(135deg, #4169e1 0%, #191970 100%)'
  }
];

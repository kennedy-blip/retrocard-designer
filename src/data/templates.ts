export interface Template {
  id: string;
  name: string;
  preview: string;
  full: string;
}

export const templates: Template[] = [
  {
    id: 'vintage-cream',
    name: 'Vintage Cream',
    preview: 'linear-gradient(135deg, #f5f0e1 0%, #e8dcc8 100%)',
    full: 'linear-gradient(135deg, #f5f0e1 0%, #e8dcc8 100%)'
  },
  {
    id: 'vintage-sepia',
    name: 'Sepia Tone',
    preview: 'linear-gradient(135deg, #d4c4a8 0%, #c4a574 100%)',
    full: 'linear-gradient(135deg, #d4c4a8 0%, #c4a574 100%)'
  },
  {
    id: 'vintage-blue',
    name: 'Ocean Blue',
    preview: 'linear-gradient(135deg, #a8c8d8 0%, #7ba3c4 100%)',
    full: 'linear-gradient(135deg, #a8c8d8 0%, #7ba3c4 100%)'
  },
  {
    id: 'vintage-green',
    name: 'Forest Green',
    preview: 'linear-gradient(135deg, #c8d8c4 0%, #a3c4a3 100%)',
    full: 'linear-gradient(135deg, #c8d8c4 0%, #a3c4a3 100%)'
  },
  {
    id: 'vintage-rose',
    name: 'Rose Pink',
    preview: 'linear-gradient(135deg, #e8d4d8 0%, #d4a8b4 100%)',
    full: 'linear-gradient(135deg, #e8d4d8 0%, #d4a8b4 100%)'
  },
  {
    id: 'vintage-sunset',
    name: 'Sunset',
    preview: 'linear-gradient(135deg, #f4d4a8 0%, #e8a864 100%)',
    full: 'linear-gradient(135deg, #f4d4a8 0%, #e8a864 100%)'
  },
  {
    id: 'vintage-linen',
    name: 'Linen',
    preview: 'linear-gradient(135deg, #e8e4d8 0%, #d8d0c4 100%)',
    full: 'linear-gradient(135deg, #e8e4d8 0%, #d8d0c4 100%)'
  },
  {
    id: 'vintage-navy',
    name: 'Navy',
    preview: 'linear-gradient(135deg, #a8b8d8 0%, #7488b4 100%)',
    full: 'linear-gradient(135deg, #a8b8d8 0%, #7488b4 100%)'
  }
];

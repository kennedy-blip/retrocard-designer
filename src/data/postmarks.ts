export interface Postmark {
  id: string;
  name: string;
  preview: string;
}

export const postmarks: Postmark[] = [
  { id: 'pm-default', name: 'Classic', preview: 'radial-gradient(circle, transparent 30%, rgba(139, 69, 19, 0.1) 70%)' },
  { id: 'pm-heavy', name: 'Heavy Cancel', preview: 'radial-gradient(circle, transparent 20%, rgba(0, 0, 0, 0.2) 80%)' },
  { id: 'pm-light', name: 'Light Cancel', preview: 'radial-gradient(circle, transparent 40%, rgba(139, 69, 19, 0.05) 70%)' },
  { id: 'pm-dated', name: 'Dated', preview: 'radial-gradient(circle, transparent 25%, rgba(70, 130, 180, 0.15) 75%)' }
];

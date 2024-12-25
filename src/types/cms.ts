// Previous imports and interfaces remain the same...

export interface CMSSection {
  id: string;
  type: string;
  content: Record<string, any>;
  order: number;
  isVisible?: boolean;
}

export interface CMSPage {
  id: string;
  name: string;
  sections: CMSSection[];
  lastModified: string;
}

export interface CMSState {
  pages: Record<string, CMSPage>;
  currentPage: string | null;
  isEditMode: boolean;
}

export type CMSAction = 
  | { type: 'TOGGLE_EDIT_MODE' }
  | { type: 'SET_CURRENT_PAGE'; payload: string }
  | { type: 'UPDATE_SECTION_ORDER'; payload: { pageId: string; sections: CMSSection[] } }
  | { type: 'TOGGLE_SECTION_VISIBILITY'; payload: { pageId: string; sectionId: string } }
  | { type: 'UPDATE_SECTION_CONTENT'; payload: { pageId: string; sectionId: string; content: Record<string, any> } };

export const defaultTemplates = [
  {
    id: 'holistic-transformation',
    name: 'Holistic Transformation',
    thumbnail: 'https://images.unsplash.com/photo-1444703686981-a3abbc4d4fe3?auto=format&fit=crop&q=80&w=400',
    blocks: [
      {
        id: 'hero-1',
        type: 'hero',
        content: {
          title: 'Mind. Body. Planet.',
          subtitle: 'Join the movement for holistic transformation',
          image: 'https://images.unsplash.com/photo-1444703686981-a3abbc4d4fe3?auto=format&fit=crop&q=80&w=1800'
        },
        order: 0
      },
      {
        id: 'text-1',
        type: 'text',
        content: {
          text: '# My Journey to Conscious Living\n\nI believe in the power of holistic transformation. By cleansing our minds of negative thoughts, nurturing our bodies with sustainable choices, and protecting our planet from pollution, we create lasting positive change.'
        },
        order: 1
      },
      {
        id: 'video-1',
        type: 'video',
        content: {
          url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
          title: 'Our Holistic Approach'
        },
        order: 2
      }
    ]
  },
  // Previous templates remain the same...
];
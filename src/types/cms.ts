// Previous imports and interfaces remain the same...

export interface PageSection {
  id: string;
  title: string;
  content: string;
  order: number;
  parentId?: string;
  type: 'text' | 'hero' | 'features' | 'cta' | 'stats';
  isVisible?: boolean;
  metadata?: Record<string, any>;
  updatedAt?: string;
}

export interface CMSPage {
  id: string;
  name: string;
  sections: PageSection[];
  lastModified: string;
  metadata?: Record<string, any>;
}

export interface EditableContentProps {
  id: string;
  title: string;
  content: string;
  pageId: string;
  className?: string;
  children?: React.ReactNode;
  onSave?: (content: string) => Promise<void>;
}

export interface DraggableSectionProps {
  id: string;
  title: string;
  type?: string;
  pageId: string;
  children: React.ReactNode;
  className?: string;
  isNested?: boolean;
  metadata?: Record<string, any>;
}

export interface EditablePageProps {
  pageId: string;
  children: React.ReactNode;
  onSectionReorder?: (sections: PageSection[]) => void;
  onContentChange?: (sectionId: string, content: string) => void;
}

export interface CMSState {
  pages: Record<string, CMSPage>;
  currentPage: string | null;
  isEditMode: boolean;
}

export type CMSAction = 
  | { type: 'TOGGLE_EDIT_MODE' }
  | { type: 'SET_CURRENT_PAGE'; payload: string }
  | { type: 'UPDATE_SECTION_ORDER'; payload: { pageId: string; sections: PageSection[] } }
  | { type: 'TOGGLE_SECTION_VISIBILITY'; payload: { pageId: string; sectionId: string } }
  | { type: 'UPDATE_SECTION_CONTENT'; payload: { pageId: string; sectionId: string; content: string } }
  | { type: 'SAVE_CHANGES'; payload: { pageId: string } }
  | { type: 'DISCARD_CHANGES'; payload: { pageId: string } };

// Template definitions for different section types
export const sectionTemplates = {
  hero: {
    type: 'hero',
    content: '',
    metadata: {
      backgroundImage: '',
      overlayColor: 'rgba(0,0,0,0.5)',
      textAlignment: 'center'
    }
  },
  text: {
    type: 'text',
    content: '',
    metadata: {
      fontSize: 'base',
      textAlignment: 'left'
    }
  },
  features: {
    type: 'features',
    content: '',
    metadata: {
      columns: 3,
      showIcons: true
    }
  },
  cta: {
    type: 'cta',
    content: '',
    metadata: {
      buttonText: 'Learn More',
      buttonUrl: '#',
      buttonStyle: 'primary'
    }
  },
  stats: {
    type: 'stats',
    content: '',
    metadata: {
      columns: 4,
      showIcons: true
    }
  }
};

export const defaultTemplates = [
  {
    id: 'holistic-transformation',
    name: 'Holistic Transformation',
    thumbnail: 'https://images.unsplash.com/photo-1444703686981-a3abbc4d4fe3?auto=format&fit=crop&q=80&w=400',
    blocks: [
      {
        id: 'hero-1',
        type: 'hero',
        content: '',
        metadata: {
          backgroundImage: 'https://images.unsplash.com/photo-1444703686981-a3abbc4d4fe3?auto=format&fit=crop&q=80&w=1800',
          overlayColor: 'rgba(0,0,0,0.5)',
          textAlignment: 'center'
        },
        order: 0
      },
      {
        id: 'text-1',
        type: 'text',
        content: '# My Journey to Conscious Living\n\nI believe in the power of holistic transformation. By cleansing our minds of negative thoughts, nurturing our bodies with sustainable choices, and protecting our planet from pollution, we create lasting positive change.',
        metadata: {
          fontSize: 'base',
          textAlignment: 'left'
        },
        order: 1
      },
      {
        id: 'video-1',
        type: 'video',
        content: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
        metadata: {
          title: 'Our Holistic Approach'
        },
        order: 2
      }
    ]
  },
  // Previous templates remain the same...
];
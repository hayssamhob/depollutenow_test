import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { CMSState, CMSAction, CMSSection } from '../types/cms';

const initialState: CMSState = {
  pages: {
    opportunity: {
      id: 'opportunity',
      name: 'Opportunity',
      sections: [],
      lastModified: new Date().toISOString()
    }
  },
  currentPage: null,
  isEditMode: false,
};

function cmsReducer(state: CMSState, action: CMSAction): CMSState {
  switch (action.type) {
    case 'TOGGLE_EDIT_MODE':
      return {
        ...state,
        isEditMode: !state.isEditMode,
      };
    case 'SET_CURRENT_PAGE':
      return {
        ...state,
        currentPage: action.payload,
      };
    case 'UPDATE_SECTION_ORDER':
      return {
        ...state,
        pages: {
          ...state.pages,
          [action.payload.pageId]: {
            ...state.pages[action.payload.pageId],
            sections: action.payload.sections,
            lastModified: new Date().toISOString(),
          },
        },
      };
    case 'TOGGLE_SECTION_VISIBILITY':
      return {
        ...state,
        pages: {
          ...state.pages,
          [action.payload.pageId]: {
            ...state.pages[action.payload.pageId],
            sections: state.pages[action.payload.pageId].sections.map(section =>
              section.id === action.payload.sectionId
                ? { ...section, isVisible: !section.isVisible }
                : section
            ),
            lastModified: new Date().toISOString(),
          },
        },
      };
    case 'UPDATE_SECTION_CONTENT':
      return {
        ...state,
        pages: {
          ...state.pages,
          [action.payload.pageId]: {
            ...state.pages[action.payload.pageId],
            sections: state.pages[action.payload.pageId].sections.map(section =>
              section.id === action.payload.sectionId
                ? { ...section, content: action.payload.content }
                : section
            ),
            lastModified: new Date().toISOString(),
          },
        },
      };
    case 'INITIALIZE_PAGE':
      if (state.pages[action.payload.pageId]) {
        return state;
      }
      return {
        ...state,
        pages: {
          ...state.pages,
          [action.payload.pageId]: {
            id: action.payload.pageId,
            name: action.payload.pageId.charAt(0).toUpperCase() + action.payload.pageId.slice(1),
            sections: action.payload.sections.map((section, index) => ({
              ...section,
              isVisible: true,
              order: section.order ?? index
            })),
            lastModified: new Date().toISOString()
          }
        }
      };
    default:
      return state;
  }
}

interface CMSContextType {
  state: CMSState;
  dispatch: React.Dispatch<CMSAction>;
  toggleEditMode: () => void;
  updateSectionOrder: (pageId: string, sections: CMSSection[]) => void;
  toggleSectionVisibility: (pageId: string, sectionId: string) => void;
  updateSectionContent: (pageId: string, sectionId: string, content: Record<string, any>) => void;
  saveChanges: () => Promise<void>;
}

const CMSContext = createContext<CMSContextType | undefined>(undefined);

export function CMSProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cmsReducer, initialState);

  const toggleEditMode = () => {
    dispatch({ type: 'TOGGLE_EDIT_MODE' });
  };

  const updateSectionOrder = (pageId: string, sections: CMSSection[]) => {
    dispatch({ type: 'UPDATE_SECTION_ORDER', payload: { pageId, sections } });
  };

  const toggleSectionVisibility = (pageId: string, sectionId: string) => {
    dispatch({ type: 'TOGGLE_SECTION_VISIBILITY', payload: { pageId, sectionId } });
  };

  const updateSectionContent = (pageId: string, sectionId: string, content: Record<string, any>) => {
    dispatch({ type: 'UPDATE_SECTION_CONTENT', payload: { pageId, sectionId, content } });
  };

  const saveChanges = async () => {
    try {
      // TODO: Implement API call to save changes
      const currentPage = state.currentPage;
      if (!currentPage) return;

      const pageData = state.pages[currentPage];
      console.log('Saving changes for page:', pageData);
      
      // Mock API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // TODO: Replace with actual API call
      // const response = await fetch('/api/cms/pages/${currentPage}', {
      //   method: 'PUT',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(pageData),
      // });
      
      console.log('Changes saved successfully');
    } catch (error) {
      console.error('Error saving changes:', error);
      throw error;
    }
  };

  return (
    <CMSContext.Provider
      value={{
        state,
        dispatch,
        toggleEditMode,
        updateSectionOrder,
        toggleSectionVisibility,
        updateSectionContent,
        saveChanges,
      }}
    >
      {children}
    </CMSContext.Provider>
  );
}

export function useCMS() {
  const context = useContext(CMSContext);
  if (context === undefined) {
    throw new Error('useCMS must be used within a CMSProvider');
  }
  return context;
}

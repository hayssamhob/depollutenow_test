import React from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { useCMS } from '../../contexts/CMSContext';
import { EyeIcon, EyeOffIcon } from 'lucide-react';
import { useAuth } from '../auth/auth-provider';
import { CMSSection } from '@/types/cms';
import { HeroSection } from './sections/hero-section';
import { StatsSection } from './sections/stats-section';
import { GridSection } from './sections/grid-section';
import { CTASection } from './sections/cta-section';

interface SectionProps {
  section: CMSSection;
  pageId?: string;
  onUpdate?: (content: any) => void;
}

export function Section({ section, pageId, onUpdate }: SectionProps) {
  const { state, toggleSectionVisibility } = useCMS();
  const { isAdmin } = useAuth();
  const isEditMode = state.isEditMode && isAdmin;

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
  } = useSortable({ id: section.id });

  const style = isEditMode ? {
    transform: CSS.Transform.toString(transform),
    transition,
    position: 'relative' as const,
  } : {};

  const isVisible = section.isVisible;

  if (!isVisible && !isEditMode) {
    return null;
  }

  return (
    <section
      ref={setNodeRef}
      style={style}
      className={`relative ${isEditMode ? 'group' : ''} ${!isVisible ? 'opacity-50' : ''}`}
      {...(isEditMode ? attributes : {})}
    >
      {isEditMode && (
        <div className="absolute -top-2 left-0 w-full h-8 bg-blue-500/20 opacity-0 group-hover:opacity-100 flex items-center justify-between px-4">
          <div
            {...listeners}
            className="cursor-move flex-1"
          >
            <div className="h-1 w-8 bg-blue-500 rounded mb-1" />
            <div className="h-1 w-8 bg-blue-500 rounded" />
          </div>
          <button
            onClick={() => pageId && toggleSectionVisibility(pageId, section.id)}
            className="p-1 hover:bg-blue-500/20 rounded"
          >
            {isVisible ? <EyeIcon size={16} /> : <EyeOffIcon size={16} />}
          </button>
        </div>
      )}
      {(() => {
        switch (section.type) {
          case 'hero':
            return <HeroSection content={section.content} onUpdate={onUpdate} />;
          case 'stats':
            return <StatsSection content={section.content} onUpdate={onUpdate} />;
          case 'grid':
            return <GridSection content={section.content} onUpdate={onUpdate} />;
          case 'cta':
            return <CTASection content={section.content} onUpdate={onUpdate} />;
          default:
            return null;
        }
      })()}
    </section>
  );
}

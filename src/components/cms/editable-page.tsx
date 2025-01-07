import React, { useEffect, useState } from 'react';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
  DragStartEvent,
  DragOverlay,
  defaultDropAnimation
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { useCMS } from '@/contexts/cms-context';
import { DraggableSection } from './draggable-section';
import { CMSSaveButton } from './cms-save-button';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase/firebase';
import { EditablePageProps, PageSection } from '@/types/cms';
import { createPortal } from 'react-dom';

const dropAnimation = {
  ...defaultDropAnimation,
  dragSourceOpacity: 0.5,
};

export function EditablePage({ 
  pageId, 
  children,
  onSectionReorder,
  onContentChange
}: EditablePageProps) {
  const { isEditMode, setIsDragging, reorderSections } = useCMS();
  const [sections, setSections] = useState<PageSection[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  useEffect(() => {
    const loadSections = async () => {
      try {
        const pageRef = doc(db, 'pages', pageId);
        const pageDoc = await getDoc(pageRef);
        
        if (pageDoc.exists()) {
          const data = pageDoc.data();
          setSections(data.sections || []);
        }
      } catch (error) {
        console.error('Error loading sections:', error);
      }
    };

    if (isEditMode) {
      loadSections();
    }
  }, [pageId, isEditMode]);

  const handleDragStart = (event: DragStartEvent) => {
    setActiveId(event.active.id as string);
    setIsDragging(true);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveId(null);
    setIsDragging(false);

    if (over && active.id !== over.id) {
      setSections((items) => {
        const oldIndex = items.findIndex((item) => item.id === active.id);
        const newIndex = items.findIndex((item) => item.id === over.id);
        
        const newSections = arrayMove(items, oldIndex, newIndex);
        
        if (onSectionReorder) {
          onSectionReorder(newSections);
        } else {
          reorderSections(pageId, newSections);
        }
        
        return newSections;
      });
    }
  };

  const handleDragCancel = () => {
    setActiveId(null);
    setIsDragging(false);
  };

  if (!isEditMode) {
    return <>{children}</>;
  }

  const activeSection = activeId ? sections.find(section => section.id === activeId) : null;

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onDragCancel={handleDragCancel}
    >
      <SortableContext
        items={sections}
        strategy={verticalListSortingStrategy}
      >
        {children}
      </SortableContext>

      {createPortal(
        <DragOverlay dropAnimation={dropAnimation}>
          {activeId && activeSection ? (
            <DraggableSection
              id={activeSection.id}
              title={activeSection.title}
              type={activeSection.type}
              metadata={activeSection.metadata}
            >
              {activeSection.content}
            </DraggableSection>
          ) : null}
        </DragOverlay>,
        document.body
      )}
      
      <CMSSaveButton />
    </DndContext>
  );
}

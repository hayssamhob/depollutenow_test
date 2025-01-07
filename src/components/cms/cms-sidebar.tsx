import { useEffect, useState } from 'react';
import { useCMS } from '@/contexts/cms-context';
import { ChevronDown, ChevronRight, GripVertical } from 'lucide-react';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

interface Section {
  id: string;
  title: string;
  isVisible: boolean;
  children?: Section[];
  level: number;
}

interface SortableSectionProps {
  section: Section;
  onToggle: (id: string) => void;
  isExpanded: boolean;
  onScroll: (id: string) => void;
}

function SortableSection({ section, onToggle, isExpanded, onScroll }: SortableSectionProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: section.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    marginLeft: `${section.level * 1}rem`,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`
        flex items-center gap-2 p-2 rounded-md cursor-pointer
        ${section.isVisible ? 'bg-green-50' : 'hover:bg-gray-50'}
        transition-colors duration-200
      `}
      onClick={() => onScroll(section.id)}
    >
      <div {...attributes} {...listeners}>
        <GripVertical className="h-4 w-4 text-gray-400 cursor-grab active:cursor-grabbing" />
      </div>
      {section.children?.length ? (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggle(section.id);
          }}
          className="p-1 hover:bg-gray-100 rounded"
        >
          {isExpanded ? (
            <ChevronDown className="h-4 w-4" />
          ) : (
            <ChevronRight className="h-4 w-4" />
          )}
        </button>
      ) : (
        <div className="w-6" />
      )}
      <span className={section.isVisible ? 'text-green-600 font-medium' : ''}>
        {section.title}
      </span>
    </div>
  );
}

export function CMSSidebar() {
  const { isEditMode } = useCMS();
  const [sections, setSections] = useState<Section[]>([]);
  const [expandedSections, setExpandedSections] = useState<Set<string>>(new Set());

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  useEffect(() => {
    // Observer for section visibility
    const observer = new IntersectionObserver(
      (entries) => {
        setSections(prev => {
          const updated = [...prev];
          entries.forEach(entry => {
            const section = updated.find(s => s.id === entry.target.id);
            if (section) {
              section.isVisible = entry.isIntersecting;
            }
          });
          return updated;
        });
      },
      { threshold: 0.1 }
    );

    // Find all sections with data-section-id
    const sectionElements = document.querySelectorAll('[data-section-id]');
    const newSections: Section[] = Array.from(sectionElements).map(el => ({
      id: el.getAttribute('data-section-id') || '',
      title: el.getAttribute('data-section-title') || 'Untitled Section',
      isVisible: false,
      level: parseInt(el.getAttribute('data-section-level') || '0', 10)
    }));

    setSections(newSections);
    sectionElements.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, [isEditMode]);

  const toggleSection = (sectionId: string) => {
    setExpandedSections(prev => {
      const next = new Set(prev);
      if (next.has(sectionId)) {
        next.delete(sectionId);
      } else {
        next.add(sectionId);
      }
      return next;
    });
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.querySelector(`[data-section-id="${sectionId}"]`);
    element?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleDragEnd = (event: any) => {
    const { active, over } = event;

    if (active.id !== over.id) {
      setSections((items) => {
        const oldIndex = items.findIndex((item) => item.id === active.id);
        const newIndex = items.findIndex((item) => item.id === over.id);
        return arrayMove(items, oldIndex, newIndex);
      });
    }
  };

  if (!isEditMode) return null;

  return (
    <div className="fixed right-0 top-0 h-screen w-64 bg-white border-l border-gray-200 shadow-lg z-40 pt-16">
      <div className="p-4 border-b border-gray-200">
        <h2 className="text-lg font-semibold">Page Sections</h2>
      </div>
      <div className="h-[calc(100vh-4rem)] overflow-y-auto">
        <div className="p-4">
          <DndContext
            sensors={sensors}
            collisionDetection={closestCenter}
            onDragEnd={handleDragEnd}
          >
            <SortableContext
              items={sections}
              strategy={verticalListSortingStrategy}
            >
              {sections.map((section) => (
                <SortableSection
                  key={section.id}
                  section={section}
                  onToggle={toggleSection}
                  isExpanded={expandedSections.has(section.id)}
                  onScroll={scrollToSection}
                />
              ))}
            </SortableContext>
          </DndContext>
        </div>
      </div>
    </div>
  );
}

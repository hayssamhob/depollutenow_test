import React from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { GripVertical } from 'lucide-react';
import { cn } from '@/lib/utils';
import { EditableContent } from './editable-content';
import { DraggableSectionProps } from '@/types/cms';

interface DraggableSectionProps {
  id: string;
  title: string;
  type?: string;
  pageId: string;
  children: React.ReactNode;
  className?: string;
  isNested?: boolean;
  metadata?: object;
}

export function DraggableSection({
  id,
  title,
  type = 'text',
  pageId,
  children,
  className,
  isNested = false,
  metadata = {}
}: DraggableSectionProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    ...metadata.style
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={cn(
        'relative group',
        isDragging && 'z-50 opacity-50',
        !isNested && 'mb-4',
        className
      )}
      data-type={type}
      data-section-id={id}
    >
      <div
        {...attributes}
        {...listeners}
        className={cn(
          'absolute cursor-grab opacity-0 group-hover:opacity-100 transition-opacity',
          isNested ? '-left-8 top-1/2 -translate-y-1/2' : '-left-12 top-4'
        )}
      >
        <GripVertical className="h-6 w-6 text-gray-400" />
      </div>
      
      {React.isValidElement(children) ? (
        React.cloneElement(children, {
          'data-section-id': id,
          'data-section-type': type,
          pageId,
          ...children.props
        })
      ) : (
        <EditableContent
          id={id}
          title={title}
          pageId={pageId}
          content={typeof children === 'string' ? children : ''}
          className={cn(
            'p-4',
            metadata.contentClassName
          )}
        />
      )}
    </div>
  );
}

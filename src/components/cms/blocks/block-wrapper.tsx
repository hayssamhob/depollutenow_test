import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { GripVertical, X } from 'lucide-react';
import { cn } from '@/lib/utils';

interface BlockWrapperProps {
  id: string;
  children: React.ReactNode;
  onDelete?: () => void;
}

export function BlockWrapper({ id, children, onDelete }: BlockWrapperProps) {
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
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={cn(
        'relative group rounded-lg border border-gray-200 bg-white p-4',
        isDragging && 'shadow-lg'
      )}
    >
      <div
        {...attributes}
        {...listeners}
        className="absolute left-2 top-2 cursor-grab opacity-0 group-hover:opacity-100 transition-opacity"
      >
        <GripVertical className="h-5 w-5 text-gray-400" />
      </div>
      {onDelete && (
        <button
          onClick={onDelete}
          className="absolute right-2 top-2 text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <X className="h-5 w-5" />
        </button>
      )}
      <div className="pt-6">{children}</div>
    </div>
  );
}
import React from 'react';
import { EditableSection } from './editable-section';
import { useCMS } from '@/contexts/cms-context';

interface WithEditableProps {
  id: string;
  title: string;
  level?: number;
}

export function withEditable<P extends object>(
  WrappedComponent: React.ComponentType<P>,
  { id, title, level = 0 }: WithEditableProps
) {
  return function WithEditableWrapper(props: P) {
    const { isEditMode } = useCMS();

    if (!isEditMode) {
      return <WrappedComponent {...props} />;
    }

    return (
      <EditableSection id={id} title={title} level={level}>
        <WrappedComponent {...props} />
      </EditableSection>
    );
  };
}

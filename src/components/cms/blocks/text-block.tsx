import { useForm } from 'react-hook-form';
import { BlockWrapper } from './block-wrapper';

interface TextBlockProps {
  block: any;
  onUpdate: (block: any) => void;
  onDelete: () => void;
  preview?: boolean;
}

export function TextBlock({ block, onUpdate, onDelete, preview }: TextBlockProps) {
  const { register, watch } = useForm({
    defaultValues: {
      content: block.content.text || '',
    },
  });

  const content = watch('content');

  if (preview) {
    return <div className="prose max-w-none">{block.content.text}</div>;
  }

  return (
    <BlockWrapper id={block.id} onDelete={onDelete}>
      <textarea
        {...register('content', {
          onChange: (e) => {
            onUpdate({
              ...block,
              content: { text: e.target.value },
            });
          },
        })}
        className="w-full min-h-[100px] p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
        placeholder="Enter your text here..."
      />
    </BlockWrapper>
  );
}
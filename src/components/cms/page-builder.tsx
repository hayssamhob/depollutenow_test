'use client';

import { useState } from 'react';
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
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { TextBlock } from './blocks/text-block';
import { ImageBlock } from './blocks/image-block';
import { VideoBlock } from './blocks/video-block';
import { EmbedBlock } from './blocks/embed-block';
import { HeroBlock } from './blocks/hero-block';

interface PageBuilderProps {
  page: any;
  onUpdate: (page: any) => void;
  isPreview?: boolean;
}

export function PageBuilder({ page, onUpdate, isPreview }: PageBuilderProps) {
  const [blocks, setBlocks] = useState<any[]>(page.blocks);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = (event: any) => {
    const { active, over } = event;

    if (active.id !== over.id) {
      setBlocks((items) => {
        const oldIndex = items.findIndex((item) => item.id === active.id);
        const newIndex = items.findIndex((item) => item.id === over.id);

        const newBlocks = arrayMove(items, oldIndex, newIndex);
        onUpdate({ ...page, blocks: newBlocks });
        return newBlocks;
      });
    }
  };

  const addBlock = (type: any) => {
    const newBlock: any = {
      id: crypto.randomUUID(),
      type,
      content: {},
      order: blocks.length,
    };

    const newBlocks = [...blocks, newBlock];
    setBlocks(newBlocks);
    onUpdate({ ...page, blocks: newBlocks });
  };

  const updateBlock = (updatedBlock: any) => {
    const newBlocks = blocks.map((block) =>
      block.id === updatedBlock.id ? updatedBlock : block
    );
    setBlocks(newBlocks);
    onUpdate({ ...page, blocks: newBlocks });
  };

  const deleteBlock = (blockId: string) => {
    const newBlocks = blocks.filter((block) => block.id !== blockId);
    setBlocks(newBlocks);
    onUpdate({ ...page, blocks: newBlocks });
  };

  const renderBlock = (block: any) => {
    const commonProps = {
      block,
      onUpdate: updateBlock,
      onDelete: () => deleteBlock(block.id),
      preview: isPreview,
    };

    switch (block.type) {
      case 'hero':
        return <HeroBlock key={block.id} {...commonProps} />;
      case 'text':
        return <TextBlock key={block.id} {...commonProps} />;
      case 'image':
        return <ImageBlock key={block.id} {...commonProps} />;
      case 'video':
        return <VideoBlock key={block.id} {...commonProps} />;
      case 'embed':
        return <EmbedBlock key={block.id} {...commonProps} />;
      default:
        return null;
    }
  };

  if (isPreview) {
    return (
      <div className="max-w-4xl mx-auto space-y-8">
        {blocks.map(renderBlock)}
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-4">
      <div className="mb-8 flex flex-wrap gap-2">
        <Button onClick={() => addBlock('hero')}>Add Hero</Button>
        <Button onClick={() => addBlock('text')}>Add Text</Button>
        <Button onClick={() => addBlock('image')}>Add Image</Button>
        <Button onClick={() => addBlock('video')}>Add Video</Button>
        <Button onClick={() => addBlock('embed')}>Add Embed</Button>
      </div>

      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <SortableContext
          items={blocks}
          strategy={verticalListSortingStrategy}
        >
          <div className="space-y-4">
            {blocks.map(renderBlock)}
          </div>
        </SortableContext>
      </DndContext>

      {blocks.length === 0 && (
        <div className="text-center py-12 border-2 border-dashed rounded-lg">
          <Plus className="mx-auto h-12 w-12 text-gray-400" />
          <p className="mt-2 text-sm text-gray-500">Add blocks to start building your page</p>
        </div>
      )}
    </div>
  );
}
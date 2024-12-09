import { motion } from 'framer-motion';
import { Book, Video, FileImage, Clock, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface LibraryItem {
  id: string;
  title: string;
  description: string;
  type: 'article' | 'video' | 'infographic';
  duration?: number;
  thumbnail?: string;
  url: string;
}

interface LibraryCardProps {
  item: LibraryItem;
}

export function LibraryCard({ item }: LibraryCardProps) {
  const TypeIcon = {
    article: Book,
    video: Video,
    infographic: FileImage,
  }[item.type];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-lg shadow-sm overflow-hidden"
    >
      {item.thumbnail && (
        <img
          src={item.thumbnail}
          alt={item.title}
          className="w-full h-48 object-cover"
        />
      )}
      <div className="p-6">
        <div className="flex items-center gap-2 text-gray-500 mb-2">
          <TypeIcon className="h-4 w-4" />
          <span className="text-sm capitalize">{item.type}</span>
          {item.duration && (
            <>
              <span className="mx-2">•</span>
              <Clock className="h-4 w-4" />
              <span className="text-sm">{item.duration} min</span>
            </>
          )}
        </div>

        <h3 className="text-lg font-semibold text-gray-900 mb-2">{item.title}</h3>
        <p className="text-gray-600 mb-4 line-clamp-2">{item.description}</p>

        <Button
          variant="outline"
          className="w-full"
          onClick={() => window.open(item.url, '_blank')}
        >
          <span>View Resource</span>
          <ExternalLink className="ml-2 h-4 w-4" />
        </Button>
      </div>
    </motion.div>
  );
}
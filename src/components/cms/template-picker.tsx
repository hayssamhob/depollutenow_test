import { defaultTemplates } from '@/types/cms';
import { Button } from '@/components/ui/button';

interface TemplatePickerProps {
  onSelect: (template: any) => void;
}

export function TemplatePicker({ onSelect }: TemplatePickerProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {defaultTemplates.map((template) => (
        <div
          key={template.id}
          className="border rounded-lg overflow-hidden hover:shadow-lg transition-shadow"
        >
          <img
            src={template.thumbnail}
            alt={template.name}
            className="w-full h-40 object-cover"
          />
          <div className="p-4">
            <h3 className="font-medium text-gray-900">{template.name}</h3>
            <Button
              onClick={() => onSelect(template)}
              variant="outline"
              className="mt-4 w-full"
            >
              Use Template
            </Button>
          </div>
        </div>
      ))}
    </div>
  );
}
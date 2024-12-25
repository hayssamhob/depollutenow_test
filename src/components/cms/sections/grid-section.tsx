import { motion } from 'framer-motion';

interface GridSectionProps {
  content: {
    title: string;
    items: Array<{
      name: string;
      region: string;
      focus: string;
    }>;
  };
  onUpdate?: (content: any) => void;
}

export function GridSection({ content, onUpdate }: GridSectionProps) {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-bold text-center mb-12">
              {content.title}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {content.items.map((item) => (
                <div
                  key={item.name}
                  className="p-6 bg-white rounded-lg shadow-sm"
                >
                  <h3 className="text-xl font-bold mb-2">{item.name}</h3>
                  <p className="text-gray-600">
                    <span className="font-medium">Region:</span> {item.region}
                  </p>
                  <p className="text-gray-600">
                    <span className="font-medium">Focus:</span> {item.focus}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

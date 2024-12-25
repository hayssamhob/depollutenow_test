import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

interface CTASectionProps {
  content: {
    title: string;
    description: string;
    button: {
      text: string;
      link: string;
    };
  };
  onUpdate?: (content: any) => void;
}

export function CTASection({ content, onUpdate }: CTASectionProps) {
  return (
    <section className="py-20 bg-gradient-to-b from-gray-900 to-gray-800 text-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              {content.title}
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              {content.description}
            </p>
            <Link to={content.button.link}>
              <Button size="lg" className="bg-green-600 hover:bg-green-700">
                {content.button.text} <ArrowRight className="ml-2" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

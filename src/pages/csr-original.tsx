import { motion } from 'framer-motion';
import { Layout } from '@/components/layout/layout';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function CSROriginalPage() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-gray-900 to-gray-800 text-white py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="container mx-auto px-4"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-center">
            CSR Original
          </h1>
          <p className="text-xl text-gray-300 text-center max-w-3xl mx-auto mb-12">
            A unique opportunity available only until December 31st, 2024. Learn why this is a critical moment for early adopters.
          </p>
        </motion.div>
      </section>

      {/* Video Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-8 text-center">
              Why This Opportunity is Time-Critical
            </h2>
            <div className="aspect-video mb-8">
              <iframe
                className="w-full h-full rounded-lg shadow-lg"
                src="https://www.youtube.com/embed/vdngKyieSY8"
                title="CSR Original Opportunity Explanation by Thomas Carriere"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
            <div className="prose max-w-none">
              <p className="text-lg text-gray-700 mb-6">
                Thomas Carriere, one of our Team Leaders, explains why the Original CSR opportunity 
                is unique and only available until December 31st, 2024. Learn about:
              </p>
              <ul className="list-disc pl-6 space-y-2 mb-8">
                <li>The difference between Original CSR and future CSR versions (CSR 25, CSR 26)</li>
                <li>The unique buyback program that makes Original CSR special</li>
                <li>How the 10% monthly buyback from PI oil sales works</li>
                <li>Why Original CSR has unlimited growth potential</li>
                <li>The importance of scarcity and market dynamics</li>
              </ul>
            </div>
            <div className="text-center mt-12">
              <Link to="/investment/packages">
                <Button size="lg" className="bg-green-600 hover:bg-green-700">
                  Get Started Now <ArrowRight className="ml-2" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}

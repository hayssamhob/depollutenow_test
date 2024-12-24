import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

export function TreatySection() {
  return (
    <section className="py-24 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold text-gray-900 mb-4"
          >
            Historic UN Plastic Treaty 2024
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-xl text-gray-600 max-w-3xl mx-auto"
          >
            A landmark agreement to end plastic pollution worldwide
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="prose max-w-none"
          >
            <p className="text-lg text-gray-700">
              The United Nations Environment Assembly has made history with a legally binding agreement 
              to address the full lifecycle of plastic, from production to disposal. This groundbreaking 
              treaty marks a crucial turning point in our fight against plastic pollution.
            </p>
            <h3 className="text-2xl font-bold mt-8 mb-4">Key Objectives by 2025:</h3>
            <ul className="space-y-2">
              {[
                "Reduce plastic production by 40% globally",
                "Eliminate single-use plastics in non-essential applications",
                "Establish mandatory recycling targets for all member states",
                "Create a global fund for plastic pollution mitigation"
              ].map((objective, index) => (
                <li key={index} className="flex items-start">
                  <span className="inline-block w-6 h-6 bg-green-500 rounded-full text-white text-center leading-6 mr-3 flex-shrink-0">
                    {index + 1}
                  </span>
                  {objective}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <h3 className="text-xl font-bold mb-4">Authoritative Sources</h3>
              <div className="space-y-4">
                <a
                  href="https://www.unep.org"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block p-4 border rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium text-gray-900">
                        United Nations Environment Programme
                      </h4>
                      <p className="text-sm text-gray-500">
                        Official resolution details and implementation framework
                      </p>
                    </div>
                    <ExternalLink className="h-5 w-5 text-gray-400" />
                  </div>
                </a>
                <a
                  href="https://www.science.org"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block p-4 border rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium text-gray-900">Science Journal</h4>
                      <p className="text-sm text-gray-500">
                        Scientific analysis of treaty impacts and implementation challenges
                      </p>
                    </div>
                    <ExternalLink className="h-5 w-5 text-gray-400" />
                  </div>
                </a>
                <a
                  href="https://www.who.int"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block p-4 border rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium text-gray-900">
                        World Health Organization
                      </h4>
                      <p className="text-sm text-gray-500">
                        Health implications and public health recommendations
                      </p>
                    </div>
                    <ExternalLink className="h-5 w-5 text-gray-400" />
                  </div>
                </a>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.blockquote
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative max-w-3xl mx-auto"
        >
          <div className="flex flex-col md:flex-row items-center gap-8 bg-white p-8 rounded-lg shadow-sm">
            <div className="w-48 h-48 relative flex-shrink-0 overflow-hidden rounded-full border-4 border-green-500">
              <img
                src="/images/pollution/Inger-Andersen-Executive-Director-UNEP.png"
                alt="Inger Andersen, Executive Director, UNEP"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1 text-left">
              <p className="text-xl italic text-gray-900 mb-4">
                "This agreement is the most significant environmental multilateral deal since the Paris accord. 
                It is an insurance policy for this generation and future ones, so they may live with plastic 
                and not be doomed by it."
              </p>
              <cite className="block text-gray-600 not-italic">
                - Inger Andersen, Executive Director, UNEP
              </cite>
            </div>
          </div>
        </motion.blockquote>
      </div>
    </section>
  );
}
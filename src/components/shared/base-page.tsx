import { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { Layout } from '../layout/layout';
import { useCMS } from '@/contexts/CMSContext';
import { Section } from '../cms/Section';
import { CMSSection } from '@/types/cms';

interface BasePageProps {
  pageId: string;
  children?: ReactNode;
  defaultSections?: CMSSection[];
}

export function BasePage({ pageId, children, defaultSections = [] }: BasePageProps) {
  const { state, dispatch } = useCMS();
  const page = state.pages[pageId];

  // Initialize page if it doesn't exist
  if (!page && defaultSections.length > 0) {
    dispatch({
      type: 'INITIALIZE_PAGE',
      payload: {
        pageId,
        sections: defaultSections,
      },
    });
  }

  return (
    <Layout>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        {children}
        {page?.sections.map((section) => (
          <Section
            key={section.id}
            section={section}
            onUpdate={(content) => {
              dispatch({
                type: 'UPDATE_SECTION_CONTENT',
                payload: {
                  pageId,
                  sectionId: section.id,
                  content,
                },
              });
            }}
          />
        ))}
      </motion.div>
    </Layout>
  );
}

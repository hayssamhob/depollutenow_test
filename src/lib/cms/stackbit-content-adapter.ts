import { doc, getDoc, updateDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase/firebase';
import { PageSection } from '@/types/cms';

interface ContentUpdate {
  path: string;
  content: any;
}

export class StackbitContentAdapter {
  private static instance: StackbitContentAdapter;
  private isVisualEditor: boolean;
  private contentDir: string;

  private constructor() {
    this.isVisualEditor = typeof window !== 'undefined' && 
      (window.location.hostname.includes('stackbit.dev') || window.location.hostname.includes('netlify-edge.com'));
    this.contentDir = '/content'; // Simplified path handling for browser
  }

  public static getInstance(): StackbitContentAdapter {
    if (!StackbitContentAdapter.instance) {
      StackbitContentAdapter.instance = new StackbitContentAdapter();
    }
    return StackbitContentAdapter.instance;
  }

  /**
   * Save content to both Firebase and local files if in Visual Editor
   */
  public async saveContent(pageId: string, sectionId: string, content: string): Promise<void> {
    // Always save to Firebase in production
    await this.saveToFirebase(pageId, sectionId, content);

    // If in Visual Editor, also save to local files
    if (this.isVisualEditor) {
      await this.saveToFiles(pageId, sectionId, content);
    }
  }

  /**
   * Save content to Firebase
   */
  private async saveToFirebase(pageId: string, sectionId: string, content: string): Promise<void> {
    const pageRef = doc(db, 'pages', pageId);
    const pageDoc = await getDoc(pageRef);

    if (!pageDoc.exists()) {
      throw new Error('Page not found');
    }

    const sections = pageDoc.data().sections || {};
    sections[sectionId] = content;

    await updateDoc(pageRef, { sections });
  }

  /**
   * Save content to local files (Visual Editor only)
   */
  private async saveToFiles(pageId: string, sectionId: string, content: string): Promise<void> {
    const filePath = `${this.contentDir}/pages/${pageId}.json`;
    
    try {
      const response = await fetch(filePath);
      const pageData = await response.json();
      
      if (!pageData.sections) {
        pageData.sections = {};
      }
      
      pageData.sections[sectionId] = content;
      
      // In browser environment, we'll use the CMS's API to save files
      if (window.stackbit?.updateContent) {
        await window.stackbit.updateContent({
          path: filePath,
          content: JSON.stringify(pageData, null, 2)
        });
      }
    } catch (error) {
      console.error('Error saving to files:', error);
      throw error;
    }
  }

  /**
   * Load content from either Firebase or local files
   */
  public async loadContent(pageId: string, sectionId: string): Promise<string | null> {
    if (this.isVisualEditor) {
      return this.loadFromFiles(pageId, sectionId);
    } else {
      return this.loadFromFirebase(pageId, sectionId);
    }
  }

  /**
   * Load content from Firebase
   */
  private async loadFromFirebase(pageId: string, sectionId: string): Promise<string | null> {
    const pageRef = doc(db, 'pages', pageId);
    const pageDoc = await getDoc(pageRef);

    if (!pageDoc.exists()) {
      return null;
    }

    const sections = pageDoc.data().sections || {};
    return sections[sectionId] || null;
  }

  /**
   * Load content from local files (Visual Editor only)
   */
  private async loadFromFiles(pageId: string, sectionId: string): Promise<string | null> {
    const filePath = `${this.contentDir}/pages/${pageId}.json`;
    
    try {
      const response = await fetch(filePath);
      const pageData = await response.json();
      
      if (!pageData.sections) {
        return null;
      }
      
      return pageData.sections[sectionId] || null;
    } catch (error) {
      console.error('Error loading from files:', error);
      return null;
    }
  }
}

import { doc, getDoc, updateDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase/firebase';
import { PageSection } from '@/types/cms';

interface GitContentUpdate {
  path: string;
  content: string;
  sha?: string;
}

export class GitContentAdapter {
  private static instance: GitContentAdapter;
  private isNetlifyEditor: boolean;

  private constructor() {
    // Check if we're running in Netlify's Visual Editor
    this.isNetlifyEditor = typeof window !== 'undefined' && 
      window.location.hostname.includes('netlify-edge.com');
  }

  public static getInstance(): GitContentAdapter {
    if (!GitContentAdapter.instance) {
      GitContentAdapter.instance = new GitContentAdapter();
    }
    return GitContentAdapter.instance;
  }

  /**
   * Save content to both Firebase and Git if in Netlify editor
   */
  public async saveContent(pageId: string, sectionId: string, content: string): Promise<void> {
    // Always save to Firebase
    await this.saveToFirebase(pageId, sectionId, content);

    // If in Netlify editor, also save to Git
    if (this.isNetlifyEditor) {
      await this.saveToGit(pageId, sectionId, content);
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

    const pageData = pageDoc.data();
    const sections = pageData.sections || [];
    const sectionIndex = sections.findIndex((s: PageSection) => s.id === sectionId);

    if (sectionIndex === -1) {
      sections.push({
        id: sectionId,
        content,
        order: sections.length,
        type: 'text',
        updatedAt: new Date().toISOString()
      });
    } else {
      sections[sectionIndex] = {
        ...sections[sectionIndex],
        content,
        updatedAt: new Date().toISOString()
      };
    }

    await updateDoc(pageRef, {
      sections,
      updatedAt: new Date().toISOString()
    });
  }

  /**
   * Save content to Git via Netlify's Visual Editor API
   */
  private async saveToGit(pageId: string, sectionId: string, content: string): Promise<void> {
    if (!this.isNetlifyEditor) return;

    const path = `src/content/sections/${pageId}/${sectionId}.json`;
    const contentObject = {
      id: sectionId,
      content,
      updatedAt: new Date().toISOString()
    };

    try {
      // Get the current file's SHA (if it exists)
      const response = await fetch(`/.netlify/git/github/contents/${path}`);
      const fileData = response.ok ? await response.json() : null;

      const update: GitContentUpdate = {
        path,
        content: JSON.stringify(contentObject, null, 2)
      };

      if (fileData?.sha) {
        update.sha = fileData.sha;
      }

      // Save to Git via Netlify's API
      await fetch('/.netlify/git/github/contents/' + path, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...update,
          message: `Update content for section ${sectionId} in page ${pageId}`,
          branch: 'main'
        })
      });
    } catch (error) {
      console.error('Error saving to Git:', error);
      throw new Error('Failed to save content to Git');
    }
  }

  /**
   * Load content from Git in Netlify editor, otherwise from Firebase
   */
  public async loadContent(pageId: string, sectionId: string): Promise<string | null> {
    if (this.isNetlifyEditor) {
      return this.loadFromGit(pageId, sectionId);
    }
    return this.loadFromFirebase(pageId, sectionId);
  }

  private async loadFromFirebase(pageId: string, sectionId: string): Promise<string | null> {
    const pageRef = doc(db, 'pages', pageId);
    const pageDoc = await getDoc(pageRef);

    if (!pageDoc.exists()) {
      return null;
    }

    const pageData = pageDoc.data();
    const sections = pageData.sections || [];
    const section = sections.find((s: PageSection) => s.id === sectionId);

    return section?.content || null;
  }

  private async loadFromGit(pageId: string, sectionId: string): Promise<string | null> {
    try {
      const path = `src/content/sections/${pageId}/${sectionId}.json`;
      const response = await fetch(`/.netlify/git/github/contents/${path}`);

      if (!response.ok) {
        return null;
      }

      const data = await response.json();
      const content = JSON.parse(atob(data.content));
      return content.content;
    } catch (error) {
      console.error('Error loading from Git:', error);
      return null;
    }
  }
}

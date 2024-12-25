import React from 'react';
import { collection, query, getDocs, updateDoc, doc } from 'firebase/firestore';
import { db } from '@/lib/firebase/config';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { toast } from 'sonner';

interface Page {
  id: string;
  name: string;
  path: string;
  lastModified: string;
  status: 'published' | 'draft';
}

export function CMSManagement() {
  const [pages, setPages] = React.useState<Page[]>([]);
  const [loading, setLoading] = React.useState(true);

  const fetchPages = React.useCallback(async () => {
    try {
      const pagesQuery = query(collection(db, 'pages'));
      const querySnapshot = await getDocs(pagesQuery);
      const pagesData = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
      } as Page));
      setPages(pagesData);
    } catch (error) {
      console.error('Error fetching pages:', error);
      toast.error('Failed to fetch pages');
    } finally {
      setLoading(false);
    }
  }, []);

  React.useEffect(() => {
    fetchPages();
  }, [fetchPages]);

  const togglePageStatus = async (pageId: string, currentStatus: string) => {
    try {
      const newStatus = currentStatus === 'published' ? 'draft' : 'published';
      await updateDoc(doc(db, 'pages', pageId), {
        status: newStatus,
      });
      setPages(pages.map(page => 
        page.id === pageId ? { ...page, status: newStatus as 'published' | 'draft' } : page
      ));
      toast.success(`Page status updated to ${newStatus}`);
    } catch (error) {
      console.error('Error updating page status:', error);
      toast.error('Failed to update page status');
    }
  };

  if (loading) {
    return <div>Loading pages...</div>;
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Pages</h2>
        <Button asChild>
          <Link to="/admin/pages/new">Create New Page</Link>
        </Button>
      </div>

      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Page Name</TableHead>
              <TableHead>Path</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Last Modified</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {pages.map((page) => (
              <TableRow key={page.id}>
                <TableCell>{page.name}</TableCell>
                <TableCell>{page.path}</TableCell>
                <TableCell>
                  <Badge variant={page.status === 'published' ? 'success' : 'warning'}>
                    {page.status}
                  </Badge>
                </TableCell>
                <TableCell>
                  {new Date(page.lastModified).toLocaleDateString()}
                </TableCell>
                <TableCell>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => togglePageStatus(page.id, page.status)}
                    >
                      {page.status === 'published' ? 'Unpublish' : 'Publish'}
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      asChild
                    >
                      <Link to={`/admin/pages/${page.id}/edit`}>Edit</Link>
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}

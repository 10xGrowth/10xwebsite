import { Metadata } from 'next';
import BookmarksWrapper from './BookmarksWrapper';

export const metadata: Metadata = {
  title: 'Bookmarks | SaSarjan Dashboard',
};

export default function BookmarksPage() {
  return <BookmarksWrapper />;
}

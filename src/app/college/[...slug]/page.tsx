import type { Metadata } from 'next';
import { getCollegeDetails } from '../../../api/services/collegeDetails';
import Page from './clientPage';

export async function generateMetadata({ params }: { params: Promise<{ slug: string[] }> }): Promise<Metadata> {
  const awaitedParams = await params;
  const [collegeSlug, course] = awaitedParams.slug;
  try {
    const collegeData = await getCollegeDetails(collegeSlug, course || null);
    if (!collegeData?.data) {
      return {
        title: 'College Not Found',
        description: 'The requested college could not be found.',
      };
    }
    return {
      title: collegeData.data.name || 'College Profile',
      description: collegeData.data.description || 'College details and information.',
    };
  } catch {
    return {
      title: 'College Not Found',
      description: 'The requested college could not be found.',
    };
  }
}

export default async function CollegeProfilePage() {
  return (
    <>
      <Page />
    </>
  );
} 
import type { Metadata } from 'next';
import { getCollegeDetails } from '../../../api/services/collegeDetails';
import Page from './clientPage';

interface PageProps {
  params: { slug: string[] };
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  try {
    const [collegeSlug, course] = params.slug;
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

export default async function CollegeProfilePage({ params }: PageProps) {
  return (
    <>
      <Page params={params}/>
    </>
  );
} 
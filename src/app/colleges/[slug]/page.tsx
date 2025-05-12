import type { Metadata } from 'next';
import CollegesPage from './ClientPage';
import { getInstituteList } from '@/api/services/instituteList';

interface State {
  state_id: number;
  state_name: string;
  state_slug: string;
}

interface ApiResponse {
  course?: {
    display_name: string;
  };
  states?: State[];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  // Await the params object before accessing slug
  const awaitedParams = await params;

// Decode URI component first
const decodedSlug = decodeURIComponent(awaitedParams.slug);
// Remove any additional params like "&page=2"
const cleanSlug = decodedSlug.split('&')[0];

  const response: ApiResponse = await getInstituteList(cleanSlug);

  const courseName = response?.course?.display_name || 'Colleges';
  const states = response?.states;
  const statesName = states
    ? states.map((state) => state.state_name).join(' & ')
    : '';

  return {
    title: `Top ${courseName} Colleges in ${statesName} – AdmitQuest`,
    description:
      `Explore top-rated ${courseName} colleges in ${statesName} to find your best match and apply easily.`,
  };
}

export default function CollegesListingPage() {
  return <CollegesPage />;
}
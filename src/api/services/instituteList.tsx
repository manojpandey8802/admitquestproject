import fetchClient from '../utils/fetchClient';

export const getInstituteList = async (slug: string, page: number = 1) => {
  try {
    const response = await fetchClient(`/utils/colleges/by-state-and-course?slug=${slug}&page=${page}&limit=6`);
    return response;
  } catch (error) {
    console.error('Error fetching all States:', error);
    throw error;
  }
};

import fetchClient from '../utils/fetchClient';

export const getInstituteList = async (slug : string) => {
  try {
    const response = await fetchClient(`/utils/colleges/by-state-and-course?slug=${slug}`);
    return response;
  } catch (error) {
    console.error('Error fetching all States:', error);
    throw error;
  }
};

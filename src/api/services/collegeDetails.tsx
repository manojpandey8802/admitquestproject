import fetchClient from '../utils/fetchClient';

export const getCollegeDetails = async ( slug : string, course: string|null) => {
    try {
      const url = course ? `/utils/colleges/details?institute_slug=${slug}&course_slug=${course}` : `/utils/colleges/details?institute_slug=${slug}`;
      const response = await fetchClient(url);
      return response;
    } catch (error) {
      console.error('Error fetching college Data:', error);
      throw error;
    }
  };
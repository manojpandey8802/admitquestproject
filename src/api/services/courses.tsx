import fetchClient from '../utils/fetchClient';

export const getCourses = async () => {
  try {
    const response = await fetchClient('/utils/courses?flag=main');
    return response;
  } catch (error) {
    console.error('Error fetching courses:', error);
    throw error;
  }
};
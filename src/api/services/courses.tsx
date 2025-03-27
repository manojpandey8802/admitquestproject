import fetchClient from '../utils/fetchClient';

export const getAllCourses = async () => {
  try {
    const response = await fetchClient('/utils/courses?flag=all');
    return response;
  } catch (error) {
    console.error('Error fetching all courses:', error);
    throw error;
  }
};
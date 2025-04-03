import fetchClient from '../utils/fetchClient';

export const getCourseWiseInstituteCount = async (courseId : number) => {
  try {
    const response = await fetchClient(`/utils/coursewiseinstitutes?course_id=${courseId}`);
    return response;
  } catch (error) {
    console.error('Error fetching all States:', error);
    throw error;
  }
};
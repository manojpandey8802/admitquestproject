import fetchClient from '../utils/fetchClient';

export const getInstituteProgram = async (instituteId : number, courseId : number) => {
  try {
    const response = await fetchClient(`/utils/institute-programs?institute_id=${instituteId}&course_id=${courseId}`);
    return response;
  } catch (error) {
    console.error('Error fetching all States:', error);
    throw error;
  }
};
import fetchClient from '../utils/fetchClient';

export const getInstituteList = async (courseID : number , stateID : number) => {
  try {
    const response = await fetchClient(`/utils/colleges/by-state-and-course?course_id=${courseID}&state_ids=${stateID}`);
    return response;
  } catch (error) {
    console.error('Error fetching all States:', error);
    throw error;
  }
};
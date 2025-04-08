import fetchClient from '../utils/fetchClient';

export const getCollegeCardDetails = async (courseId : number , instituteId : number) => {
  try {
    const response = await fetchClient(`/utils/colleges/card?course_id=${courseId}&institute_id=${instituteId}`);
    return response;
  } catch (error) {
    console.error('Error fetching College Card Details:', error);
    throw error;
  }
};
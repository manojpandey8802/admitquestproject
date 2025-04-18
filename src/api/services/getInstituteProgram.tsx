import fetchClient from '../utils/fetchClient';

export const getInstituteProgram = async (instituteId : number) => {
  try {
    const response = await fetchClient(`/utils/institute-programs?institute_id=${instituteId}`);
    return response;
  } catch (error) {
    console.error('Error fetching all States:', error);
    throw error;
  }
};
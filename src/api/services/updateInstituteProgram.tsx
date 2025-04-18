import fetchClient from '../utils/fetchClient';

export const updateInstituteProgram = async (
  institute_course_summary_id: number, 
  institute_program_id: number,
  token: string
) => {
  try {
    if (!token) {
      throw new Error('No authentication token provided');
    }

    const requestOptions = {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `${token}`
      },
      body: JSON.stringify({
        institute_course_summary_id,
        institute_program_id
      })
    };

    const response = await fetchClient('/users/applications/update-institute-program', requestOptions);
    return response;
  } catch (error) {
    console.error('Error updating institute program:', error);
    throw error;
  }
};
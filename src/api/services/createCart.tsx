import fetchClient from '../utils/fetchClient';

export const createCart = async (
  institute_course_summary_id: number, 
  institute_program_ids: number[],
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
        institute_program_ids
      })
    };

    const response = await fetchClient('/users/applications/create', requestOptions);
    return response;
  } catch (error) {
    console.error('Error creating cart:', error);
    throw error;
  }
};
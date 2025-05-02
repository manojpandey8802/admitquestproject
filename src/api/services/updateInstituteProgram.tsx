import fetchClient from '../utils/fetchClient';

export const updateInstituteProgram = async (
  application_id: number,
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
        application_id,
        institute_program_ids
      })
    };

    const response = await fetchClient('/users/institute-programs/update', requestOptions);
    return response;
  } catch (error) {
    console.error('Error updating institute program:', error);
    throw error;
  }
};
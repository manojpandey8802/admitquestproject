import fetchClient from '../utils/fetchClient';

export const getAllStates = async () => {
  try {
    const response = await fetchClient('/utils/states');
    return response;
  } catch (error) {
    console.error('Error fetching all States:', error);
    throw error;
  }
};
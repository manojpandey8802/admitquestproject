import fetchClient from '../utils/fetchClient';

export const addPackage = async (packageId: number, token: string) => {
  try {
    if (!token) throw new Error('No authentication token provided');
    const requestOptions = {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `${token}`
      },
      body: JSON.stringify({ package_id: packageId })
    };
    const response = await fetchClient('/users/packages/add', requestOptions);
    return response;
  } catch (error) {
    console.error('Error adding package:', error);
    throw error;
  }
};



export const removePackage = async (packageId: number, token: string) => {
  try {
    if (!token) throw new Error('No authentication token provided');
    const requestOptions = {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `${token}`
      },
      body: JSON.stringify({ package_id: packageId })
    };
    const response = await fetchClient('/users/packages/remove', requestOptions);
    return response;
  } catch (error) {
    console.error('Error Removing package:', error);
    throw error;
  }
};

import fetchClient from '../utils/fetchClient';

export const getArticlesListing = async () => {
  try {
    const response = await fetchClient('/utils/articles?order=desc&limit=10');
    return response;
  } catch (error) {
    console.error('Error fetching articles linsting:', error);
    throw error;
  }
};


export const getArticleDetails = async ( slug : string) => {
    try {
      const response = await fetchClient(`/utils/articles/${slug}`);
      return response;
    } catch (error) {
      console.error('Error fetching Article Data:', error);
      throw error;
    }
  };
import fetchClient from '../utils/fetchClient';

export const getArticlesListing = async (pageNumber : number) => {
  try {
    const response = await fetchClient(`/utils/articles?order=desc&limit=6&page=${pageNumber}`);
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


  export const getSimilarArticlesListing = async (link_id : number) => {
    try {
      const response = await fetchClient(`/utils/articles?order=desc&limit=6&link_type=course&link_id=${link_id}`);
      return response;
    } catch (error) {
      console.error('Error fetching articles linsting:', error);
      throw error;
    }
  };
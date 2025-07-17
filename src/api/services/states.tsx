import fetchClient from '../utils/fetchClient';
import { StateType, StateCityByPincodeType, CityType } from '@/ types/type';

export const getAllStates = async () => {
  try {
    const response = await fetchClient('/utils/states');
    return response;
  } catch (error) {
    console.error('Error fetching all States:', error);
    throw error;
  }
};

export const getStates = async (): Promise<{ success: boolean; data?: StateType[]; message?: string }> => {
  try {
    const response = await fetchClient("/utils/states", {
      method: "GET",
    });
    return { success: true, data: response.data, message: response.message };
  } catch (error) {
    console.error("Error fetching states:", error);
    return {
      success: false,
      message: error instanceof Error ? error.message : "An unknown error occurred",
    };
  }
};

export const getStateCityByPincode = async (pincode: string): Promise<{ success: boolean; data?: StateCityByPincodeType[]; message?: string }> => {
  try {
    const response = await fetchClient(`/utils/city-state-by-pincode?pincode=${pincode}`, {
      method: "GET",
    });
    return { success: true, data: response.data, message: response.message };
  } catch (error) {
    console.error("Error fetching state/city by pincode:", error);
    return {
      success: false,
      message: error instanceof Error ? error.message : "An unknown error occurred",
    };
  }
};

export const getCitiesByStateFetch = async (state_id: number): Promise<{ success: boolean; data?: CityType[]; message?: string }> => {
  try {
    const response = await fetchClient(`/utils/cities/by-state?state_id=${state_id}`, {
      method: "GET",
    });
    return { success: true, data: response.data, message: response.message };
  } catch (error) {
    console.error("Error fetching cities by state:", error);
    return {
      success: false,
      message: error instanceof Error ? error.message : "An unknown error occurred",
    };
  }
};


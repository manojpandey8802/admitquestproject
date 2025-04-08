import fetchClient from '../utils/fetchClient';

interface getInstitute {
  courseID: number;
  stateID: number;
  page?: number | null;
  limit?: number | null;
  minFee?: number | null;
  maxFee?: number | null;
  roiMin?: number | null;
  roiMax?: number | null;
  examId?: number | null;
}

export const getInstituteList = async ({ courseID, stateID, page, limit, minFee, maxFee, roiMin, roiMax, examId }: getInstitute) => {
  try {
    let url = `/utils/colleges/by-state-and-course?course_id=${courseID}&state_ids=${stateID},72`;
    
    if (page !== null && page !== undefined) url += `&page=${page}`;
    if (limit !== null && limit !== undefined) url += `&limit=${limit}`;
    if (minFee !== null && minFee !== undefined) url += `&min_fee=${minFee}`;
    if (maxFee !== null && maxFee !== undefined) url += `&max_fee=${maxFee}`;
    if (roiMin !== null && roiMin !== undefined) url += `&roi_min=${roiMin}`;
    if (roiMax !== null && roiMax !== undefined) url += `&max_roi=${roiMax}`;
    if (examId !== null && examId !== undefined) url += `&exam_id=${examId}`;

    const response = await fetchClient(url);
    return response;
  } catch (error) {
    console.error('Error fetching all States:', error);
    throw error;
  }
};
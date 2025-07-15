import { useState, useEffect, useCallback } from 'react';
import { getApplications } from '@/api/services/getApplications';
import { useAddedColleges } from '@/context/AddedCollegesContext';
import { Data } from '@/types/application';

interface UseApplicationsReturn {
  applicationsData: Data | null;
  isLoading: boolean;
  error: Error | null;
  refetch: () => Promise<void>;
}

export const useApplications = (token: string): UseApplicationsReturn => {
  const [applicationsData, setApplicationsData] = useState<Data | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<Error | null>(null);
  const { setAddedColleges, setTotalSavedMoney } = useAddedColleges();

  const fetchApplications = useCallback(async () => {
    if (!token) return;
    
    try {
      setIsLoading(true);
      setError(null);
      const response = await getApplications(token);
      console.log(response);
      setApplicationsData(response.data);
    } catch (err) {
      console.error('Error fetching applications:', err);
      setError(err instanceof Error ? err : new Error('Failed to fetch applications'));
    } finally {
      setIsLoading(false);
    }
  }, [token]);

  // Effect for initial load
  useEffect(() => {
    if (token) {
      fetchApplications();
    }
  }, [token, fetchApplications]);

  // Effect for updating context
  useEffect(() => {
    if (applicationsData?.applications) {
      const addedApplications = applicationsData.applications.map(app => ({
        instituteId: app.institute_id,
        courseId: app.course_id
      }));
      setAddedColleges(addedApplications);
      if (applicationsData.cart?.total_discount_amount) {
        setTotalSavedMoney(applicationsData.cart.total_discount_amount);
      }
    }
  }, [applicationsData, setAddedColleges, setTotalSavedMoney]);

  return {
    applicationsData,
    isLoading,
    error,
    refetch: fetchApplications,
  };
}; 
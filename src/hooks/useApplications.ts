import { useState, useEffect, useCallback } from 'react';
import { getApplications } from '../api/services/getApplications';
import { Data } from '../types/application';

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

  const fetchApplications = useCallback(async () => {
    if (!token) return;
    
    try {
      setIsLoading(true);
      setError(null);
      const response = await getApplications(token);
      setApplicationsData(response.data);
    } catch (err) {
      console.error('Error fetching applications:', err); // Debug log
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

  // Effect for localStorage update
  useEffect(() => {
    if (applicationsData?.applications) {
      const allInstituteIds = applicationsData.applications.map(app => app.institute_id);
      localStorage.setItem('addedColleges', JSON.stringify(allInstituteIds));
    }
  }, [applicationsData]);

  return {
    applicationsData,
    isLoading,
    error,
    refetch: fetchApplications,
  };
}; 
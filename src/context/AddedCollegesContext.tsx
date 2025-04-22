"use client";
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface AddedApplication {
  instituteId: number;
  courseId: number;
}

interface AddedCollegesContextType {
  addedColleges: AddedApplication[];
  totalSavedMoney: number;
  setAddedColleges: (colleges: AddedApplication[]) => void;
  setTotalSavedMoney: (money: number) => void;
}

const AddedCollegesContext = createContext<AddedCollegesContextType | undefined>(undefined);

export const AddedCollegesProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [addedColleges, setAddedColleges] = useState<AddedApplication[]>([]);
  const [totalSavedMoney, setTotalSavedMoney] = useState<number>(0);

  // Load initial data from localStorage
  useEffect(() => {
    try {
      const storedColleges = localStorage.getItem('addedColleges');
      const storedMoney = localStorage.getItem('totalSavedMoney');
      
      if (storedColleges) {
        setAddedColleges(JSON.parse(storedColleges));
      }
      if (storedMoney) {
        setTotalSavedMoney(JSON.parse(storedMoney));
      }
    } catch (error) {
      console.error('Error loading data from localStorage:', error);
    }
  }, []);

  // Update localStorage when values change
  useEffect(() => {
    localStorage.setItem('addedColleges', JSON.stringify(addedColleges));
  }, [addedColleges]);

  useEffect(() => {
    localStorage.setItem('totalSavedMoney', JSON.stringify(totalSavedMoney));
  }, [totalSavedMoney]);

  return (
    <AddedCollegesContext.Provider 
      value={{ 
        addedColleges, 
        totalSavedMoney, 
        setAddedColleges, 
        setTotalSavedMoney 
      }}
    >
      {children}
    </AddedCollegesContext.Provider>
  );
};

export const useAddedColleges = () => {
  const context = useContext(AddedCollegesContext);
  if (context === undefined) {
    throw new Error('useAddedColleges must be used within an AddedCollegesProvider');
  }
  return context;
}; 
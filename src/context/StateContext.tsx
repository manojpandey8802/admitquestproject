"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";

interface StateContextProps {
    state_id: number;
    state_name: string;
    institute_count: number;
    state_slug: string;
}

interface StateContextType {
    states: StateContextProps[];
    setStates: (states: StateContextProps[]) => void;
    loading: boolean;
}

const StateContext = createContext<StateContextType | undefined>(undefined);

export function StateProvider({ children }: { children: ReactNode }) {
    const [states, setStates] = useState<StateContextProps[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Load states from localStorage on component mount
        const loadStates = () => {
            try {
                const savedStates = localStorage.getItem('selectedStates');
                if (savedStates) {
                    setStates(JSON.parse(savedStates));
                }
            } catch (error) {
                console.error('Error loading states from localStorage:', error);
            } finally {
                setLoading(false);
            }
        };

        loadStates();
    }, []);

    // Save states to localStorage whenever they change
    useEffect(() => {
        if (states.length > 0) {
            localStorage.setItem('selectedStates', JSON.stringify(states));
        }
    }, [states]);

    return (
        <StateContext.Provider value={{ states, setStates, loading }}>
            {children}
        </StateContext.Provider>
    );
}

export function useStates() {
    const context = useContext(StateContext);
    if (context === undefined) {
        throw new Error('useStates must be used within a StateProvider');
    }
    return context;
}


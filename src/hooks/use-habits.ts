'use client';

import { useState, useEffect, useCallback } from 'react';
import type { Habit, TrackingData } from '@/lib/types';
import { useToast } from './use-toast';

const HABITS_STORAGE_KEY = 'habits';
const TRACKING_STORAGE_KEY = 'habit_tracking';

// Default data for demonstration purposes on first load
const defaultHabits: Habit[] = [
  { id: '1', name: 'Morning Meditation', description: '10 minutes of guided meditation.' },
  { id: '2', name: 'Read a book', description: 'Read 20 pages of a non-fiction book.' },
  { id: '3', name: 'Go for a walk', description: 'A 30-minute walk in the park.' },
];

const defaultTrackingData: TrackingData = {
  '1': {
    '2024-07-15': true,
    '2024-07-16': true,
    '2024-07-17': false,
    '2024-07-18': true,
  },
  '2': {
    '2024-07-15': true,
    '2024-07-16': true,
    '2024-07-17': true,
    '2024-07-18': true,
  },
};

export const useHabits = () => {
  const [habits, setHabits] = useState<Habit[]>([]);
  const [trackingData, setTrackingData] = useState<TrackingData>({});
  const { toast } = useToast();

  useEffect(() => {
    try {
      const storedHabits = localStorage.getItem(HABITS_STORAGE_KEY);
      const storedTrackingData = localStorage.getItem(TRACKING_STORAGE_KEY);

      if (storedHabits) {
        setHabits(JSON.parse(storedHabits));
      } else {
        setHabits(defaultHabits); // Load default data if nothing is stored
      }
      if (storedTrackingData) {
        setTrackingData(JSON.parse(storedTrackingData));
      } else {
        setTrackingData(defaultTrackingData); // Load default data
      }
    } catch (error) {
      console.error('Failed to access localStorage:', error);
      // Fallback to default data if localStorage is not available
      setHabits(defaultHabits);
      setTrackingData(defaultTrackingData);
    }
  }, []);

  useEffect(() => {
    try {
        if (habits.length > 0) { // Only save if there's something to save
            localStorage.setItem(HABITS_STORAGE_KEY, JSON.stringify(habits));
        }
        if (Object.keys(trackingData).length > 0) {
            localStorage.setItem(TRACKING_STORAGE_KEY, JSON.stringify(trackingData));
        }
    } catch (error) {
      console.error('Failed to save to localStorage:', error);
    }
  }, [habits, trackingData]);

  const addHabit = useCallback((name: string, description?: string) => {
    const newHabit: Habit = {
      id: new Date().toISOString(),
      name,
      description,
    };
    setHabits((prev) => [...prev, newHabit]);
    toast({
        title: "Habit Created!",
        description: `You're ready to start tracking "${name}".`
    })
  }, [toast]);
  
  const deleteHabit = useCallback((habitId: string) => {
    setHabits((prev) => prev.filter((h) => h.id !== habitId));
    setTrackingData((prev) => {
        const newTrackingData = {...prev};
        delete newTrackingData[habitId];
        return newTrackingData;
    });
    toast({
        title: "Habit Removed",
        description: "The habit has been deleted successfully."
    })
  }, [toast]);

  const toggleDay = useCallback((habitId: string, date: string) => {
    setTrackingData((prev) => {
      const newTrackingData = { ...prev };
      if (!newTrackingData[habitId]) {
        newTrackingData[habitId] = {};
      }
      newTrackingData[habitId][date] = !newTrackingData[habitId][date];
      
      const isCompleted = newTrackingData[habitId][date];
      if(isCompleted) {
        toast({
            title: "Great job!",
            description: `You've completed your habit for today.`
        })
      }

      return newTrackingData;
    });
  }, [toast]);

  return { habits, trackingData, addHabit, deleteHabit, toggleDay };
};

import { useState, useEffect } from 'react';
import { Workout, WorkoutData, Exercise } from '@/types';
import { formatDate } from '@/lib/utils';

const STORAGE_KEY = 'gym-tracker-workouts';

export function useWorkouts() {
  const [workouts, setWorkouts] = useState<WorkoutData>(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : {};
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(workouts));
  }, [workouts]);

  const addWorkout = (date: Date, exercises: Exercise[]) => {
    const dateKey = formatDate(date);
    const workout: Workout = {
      id: crypto.randomUUID(),
      date: dateKey,
      exercises,
      createdAt: new Date().toISOString(),
    };

    setWorkouts(prev => ({
      ...prev,
      [dateKey]: workout,
    }));
  };

  const updateWorkout = (date: Date, exercises: Exercise[]) => {
    const dateKey = formatDate(date);
    setWorkouts(prev => {
      const existing = prev[dateKey];
      if (!existing) return prev;

      return {
        ...prev,
        [dateKey]: {
          ...existing,
          exercises,
        },
      };
    });
  };

  const deleteWorkout = (date: Date) => {
    const dateKey = formatDate(date);
    setWorkouts(prev => {
      const newWorkouts = { ...prev };
      delete newWorkouts[dateKey];
      return newWorkouts;
    });
  };

  const getWorkout = (date: Date): Workout | undefined => {
    const dateKey = formatDate(date);
    return workouts[dateKey];
  };

  const hasWorkout = (date: Date): boolean => {
    const dateKey = formatDate(date);
    return !!workouts[dateKey];
  };

  return {
    workouts,
    addWorkout,
    updateWorkout,
    deleteWorkout,
    getWorkout,
    hasWorkout,
  };
}

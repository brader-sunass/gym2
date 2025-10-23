export interface Exercise {
  id: string;
  name: string;
  sets: number;
  reps: number;
  weight: number;
}

export interface Workout {
  id: string;
  date: string; // ISO format: YYYY-MM-DD
  exercises: Exercise[];
  createdAt: string;
}

export interface WorkoutData {
  [date: string]: Workout;
}

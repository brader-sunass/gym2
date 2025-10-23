import React from 'react';
import { Dumbbell, Calendar, Trash2, Edit } from 'lucide-react';
import { Button } from './ui/Button';
import { Workout } from '@/types';

interface WorkoutDetailsProps {
  workout: Workout;
  date: Date;
  onEdit: () => void;
  onDelete: () => void;
  onClose: () => void;
}

export function WorkoutDetails({ workout, date, onEdit, onDelete, onClose }: WorkoutDetailsProps) {
  const formatDateString = (date: Date) => {
    return new Intl.DateTimeFormat('es-ES', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }).format(date);
  };

  const totalSets = workout.exercises.reduce((sum, ex) => sum + ex.sets, 0);
  const totalReps = workout.exercises.reduce((sum, ex) => sum + (ex.sets * ex.reps), 0);
  const totalWeight = workout.exercises.reduce((sum, ex) => sum + (ex.sets * ex.weight), 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start gap-3">
        <div className="p-3 rounded-lg bg-primary/10">
          <Calendar className="h-6 w-6 text-primary" />
        </div>
        <div className="flex-1">
          <h3 className="text-lg font-semibold capitalize">
            {formatDateString(date)}
          </h3>
          <p className="text-sm text-muted-foreground">
            {workout.exercises.length} ejercicio{workout.exercises.length !== 1 ? 's' : ''}
          </p>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-3 gap-4">
        <div className="p-3 rounded-lg bg-muted/50 text-center">
          <p className="text-2xl font-bold text-primary">{totalSets}</p>
          <p className="text-xs text-muted-foreground mt-1">Series totales</p>
        </div>
        <div className="p-3 rounded-lg bg-muted/50 text-center">
          <p className="text-2xl font-bold text-primary">{totalReps}</p>
          <p className="text-xs text-muted-foreground mt-1">Repeticiones</p>
        </div>
        <div className="p-3 rounded-lg bg-muted/50 text-center">
          <p className="text-2xl font-bold text-primary">{totalWeight.toFixed(1)}</p>
          <p className="text-xs text-muted-foreground mt-1">kg totales</p>
        </div>
      </div>

      {/* Exercises List */}
      <div className="space-y-3">
        <h4 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide">
          Ejercicios
        </h4>
        <div className="space-y-2 max-h-[40vh] overflow-y-auto pr-2">
          {workout.exercises.map((exercise, index) => (
            <div
              key={exercise.id}
              className="p-4 rounded-lg border bg-card hover:bg-accent/50 transition-colors"
            >
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-md bg-primary/10">
                  <Dumbbell className="h-4 w-4 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <h5 className="font-semibold text-sm mb-2">{exercise.name}</h5>
                  <div className="flex flex-wrap gap-3 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <span className="font-semibold text-foreground">{exercise.sets}</span>
                      series
                    </span>
                    <span className="text-muted-foreground">×</span>
                    <span className="flex items-center gap-1">
                      <span className="font-semibold text-foreground">{exercise.reps}</span>
                      reps
                    </span>
                    {exercise.weight > 0 && (
                      <>
                        <span className="text-muted-foreground">@</span>
                        <span className="flex items-center gap-1">
                          <span className="font-semibold text-foreground">{exercise.weight}</span>
                          kg
                        </span>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-3 pt-4 border-t">
        <Button
          variant="outline"
          onClick={onClose}
          className="flex-1"
        >
          Cerrar
        </Button>
        <Button
          variant="outline"
          onClick={onEdit}
          className="flex-1"
        >
          <Edit className="h-4 w-4" />
          Editar
        </Button>
        <Button
          variant="destructive"
          onClick={onDelete}
        >
          <Trash2 className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}

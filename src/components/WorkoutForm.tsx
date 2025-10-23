import React, { useState, useEffect } from 'react';
import { Plus, Trash2, Save, Dumbbell } from 'lucide-react';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { Exercise } from '@/types';
import { cn } from '@/lib/utils';

interface WorkoutFormProps {
  initialExercises?: Exercise[];
  onSave: (exercises: Exercise[]) => void;
  onCancel: () => void;
}

export function WorkoutForm({ initialExercises = [], onSave, onCancel }: WorkoutFormProps) {
  const [exercises, setExercises] = useState<Exercise[]>(
    initialExercises.length > 0
      ? initialExercises
      : [createEmptyExercise()]
  );

  function createEmptyExercise(): Exercise {
    return {
      id: crypto.randomUUID(),
      name: '',
      sets: 0,
      reps: 0,
      weight: 0,
    };
  }

  const addExercise = () => {
    setExercises([...exercises, createEmptyExercise()]);
  };

  const removeExercise = (id: string) => {
    if (exercises.length > 1) {
      setExercises(exercises.filter(ex => ex.id !== id));
    }
  };

  const updateExercise = (id: string, field: keyof Exercise, value: string | number) => {
    setExercises(exercises.map(ex =>
      ex.id === id ? { ...ex, [field]: value } : ex
    ));
  };

  const handleSave = () => {
    const validExercises = exercises.filter(ex =>
      ex.name.trim() !== '' && ex.sets > 0 && ex.reps > 0
    );

    if (validExercises.length === 0) {
      alert('Por favor, completa al menos un ejercicio con nombre, series y repeticiones.');
      return;
    }

    onSave(validExercises);
  };

  const isFormValid = exercises.some(ex =>
    ex.name.trim() !== '' && ex.sets > 0 && ex.reps > 0
  );

  return (
    <div className="space-y-6">
      <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-2">
        {exercises.map((exercise, index) => (
          <div
            key={exercise.id}
            className="p-4 border rounded-lg bg-card space-y-3 relative"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Dumbbell className="h-4 w-4 text-primary" />
                <h4 className="font-semibold text-sm">Ejercicio {index + 1}</h4>
              </div>
              {exercises.length > 1 && (
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => removeExercise(exercise.id)}
                  className="h-8 w-8 text-destructive hover:text-destructive"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              )}
            </div>

            <div className="space-y-3">
              <div>
                <label className="text-xs font-medium text-muted-foreground mb-1 block">
                  Nombre del ejercicio
                </label>
                <Input
                  type="text"
                  placeholder="Ej: Press de banca"
                  value={exercise.name}
                  onChange={(e) => updateExercise(exercise.id, 'name', e.target.value)}
                  className="w-full"
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="text-xs font-medium text-muted-foreground mb-1 block">
                    Series
                  </label>
                  <Input
                    type="number"
                    min="0"
                    placeholder="0"
                    value={exercise.sets || ''}
                    onChange={(e) => updateExercise(exercise.id, 'sets', parseInt(e.target.value) || 0)}
                  />
                </div>

                <div>
                  <label className="text-xs font-medium text-muted-foreground mb-1 block">
                    Reps
                  </label>
                  <Input
                    type="number"
                    min="0"
                    placeholder="0"
                    value={exercise.reps || ''}
                    onChange={(e) => updateExercise(exercise.id, 'reps', parseInt(e.target.value) || 0)}
                  />
                </div>

                <div>
                  <label className="text-xs font-medium text-muted-foreground mb-1 block">
                    Peso (kg)
                  </label>
                  <Input
                    type="number"
                    min="0"
                    step="0.5"
                    placeholder="0"
                    value={exercise.weight || ''}
                    onChange={(e) => updateExercise(exercise.id, 'weight', parseFloat(e.target.value) || 0)}
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-3 pt-4 border-t">
        <Button
          variant="outline"
          onClick={addExercise}
          className="w-full"
        >
          <Plus className="h-4 w-4" />
          Agregar ejercicio
        </Button>

        <div className="flex gap-3">
          <Button
            variant="outline"
            onClick={onCancel}
            className="flex-1"
          >
            Cancelar
          </Button>
          <Button
            onClick={handleSave}
            disabled={!isFormValid}
            className="flex-1"
          >
            <Save className="h-4 w-4" />
            Guardar entrenamiento
          </Button>
        </div>
      </div>
    </div>
  );
}

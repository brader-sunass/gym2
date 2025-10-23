import { useState, useEffect } from 'react';
import { X, Save, Calendar, User, FileText } from 'lucide-react';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { Task } from '../types/agenda';

interface TaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (task: Omit<Task, 'id' | 'createdAt'>) => void;
  selectedDate: Date;
  existingTask?: Task;
}

export function TaskModal({ isOpen, onClose, onSave, selectedDate, existingTask }: TaskModalProps) {
  const [taskName, setTaskName] = useState('');
  const [taskDate, setTaskDate] = useState('');
  const [taskActor, setTaskActor] = useState('');

  useEffect(() => {
    if (isOpen) {
      if (existingTask) {
        setTaskName(existingTask.name);
        setTaskDate(existingTask.date);
        setTaskActor(existingTask.actor);
      } else {
        setTaskName('');
        setTaskDate(format(selectedDate, 'yyyy-MM-dd'));
        setTaskActor('');
      }
    }
  }, [isOpen, selectedDate, existingTask]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      name: taskName,
      date: taskDate,
      actor: taskActor,
    });
    handleClose();
  };

  const handleClose = () => {
    setTaskName('');
    setTaskDate('');
    setTaskActor('');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md transform transition-all">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div>
            <h3 className="text-xl font-bold text-gray-900">
              {existingTask ? 'Editar Tarea' : 'Nueva Tarea'}
            </h3>
            <p className="text-sm text-gray-500 mt-1">
              {format(selectedDate, "d 'de' MMMM, yyyy", { locale: es })}
            </p>
          </div>
          <button
            onClick={handleClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="h-5 w-5 text-gray-500" />
          </button>
        </div>

        {/* Formulario */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {/* Nombre de la Tarea */}
          <div>
            <label htmlFor="taskName" className="block text-sm font-medium text-gray-700 mb-2">
              <div className="flex items-center gap-2">
                <FileText className="h-4 w-4 text-blue-600" />
                Nombre de la Tarea
              </div>
            </label>
            <input
              id="taskName"
              type="text"
              value={taskName}
              onChange={(e) => setTaskName(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              placeholder="Ej: Reunión con equipo técnico"
              required
            />
          </div>

          {/* Fecha de Ejecución */}
          <div>
            <label htmlFor="taskDate" className="block text-sm font-medium text-gray-700 mb-2">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-blue-600" />
                Fecha de Ejecución
              </div>
            </label>
            <input
              id="taskDate"
              type="date"
              value={taskDate}
              onChange={(e) => setTaskDate(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              required
            />
          </div>

          {/* Actor/Responsable */}
          <div>
            <label htmlFor="taskActor" className="block text-sm font-medium text-gray-700 mb-2">
              <div className="flex items-center gap-2">
                <User className="h-4 w-4 text-blue-600" />
                Actor/Responsable
              </div>
            </label>
            <input
              id="taskActor"
              type="text"
              value={taskActor}
              onChange={(e) => setTaskActor(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              placeholder="Ej: Juan Pérez"
              required
            />
          </div>

          {/* Botones */}
          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={handleClose}
              className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium transition-colors"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium transition-colors flex items-center justify-center gap-2 shadow-md"
            >
              <Save className="h-4 w-4" />
              Guardar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

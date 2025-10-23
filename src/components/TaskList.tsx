import { Calendar, User, Trash2, Edit } from 'lucide-react';
import { format, parseISO } from 'date-fns';
import { es } from 'date-fns/locale';
import { Task } from '../types/agenda';

interface TaskListProps {
  tasks: Task[];
  onEdit: (task: Task) => void;
  onDelete: (taskId: string) => void;
}

export function TaskList({ tasks, onEdit, onDelete }: TaskListProps) {
  if (tasks.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-md p-8 text-center border border-gray-100">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 mb-4">
          <Calendar className="h-8 w-8 text-gray-400" />
        </div>
        <p className="text-gray-500 text-lg">No hay tareas para este día</p>
        <p className="text-gray-400 text-sm mt-2">Haz clic en el calendario para agregar una tarea</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {tasks.map((task) => (
        <div
          key={task.id}
          className="bg-white rounded-xl shadow-md border border-gray-100 p-5 hover:shadow-lg transition-shadow"
        >
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1 min-w-0">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                {task.name}
              </h3>
              
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Calendar className="h-4 w-4 text-blue-600 flex-shrink-0" />
                  <span>
                    {format(parseISO(task.date), "d 'de' MMMM, yyyy", { locale: es })}
                  </span>
                </div>
                
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <User className="h-4 w-4 text-blue-600 flex-shrink-0" />
                  <span>{task.actor}</span>
                </div>
              </div>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => onEdit(task)}
                className="p-2 hover:bg-blue-50 rounded-lg transition-colors group"
                title="Editar tarea"
              >
                <Edit className="h-4 w-4 text-gray-400 group-hover:text-blue-600" />
              </button>
              <button
                onClick={() => {
                  if (confirm('¿Estás seguro de que deseas eliminar esta tarea?')) {
                    onDelete(task.id);
                  }
                }}
                className="p-2 hover:bg-red-50 rounded-lg transition-colors group"
                title="Eliminar tarea"
              >
                <Trash2 className="h-4 w-4 text-gray-400 group-hover:text-red-600" />
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

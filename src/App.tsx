import { useState } from 'react';
import { LogOut, Plus } from 'lucide-react';
import { Login } from './components/Login';
import { AgendaCalendar } from './components/AgendaCalendar';
import { TaskModal } from './components/TaskModal';
import { TaskList } from './components/TaskList';
import { useAuth } from './hooks/useAuth';
import { useTasks } from './hooks/useTasks';
import { Task } from './types/agenda';

function App() {
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | undefined>(undefined);
  const [loginError, setLoginError] = useState('');

  const { isAuthenticated, currentUser, login, logout } = useAuth();
  const { addTask, updateTask, deleteTask, getTasksForDate, hasTasks } = useTasks();

  const handleLogin = (username: string, password: string) => {
    const success = login(username, password);
    if (!success) {
      setLoginError('Usuario o contraseña incorrectos');
    } else {
      setLoginError('');
    }
  };

  const handleSelectDate = (date: Date) => {
    setSelectedDate(date);
    setEditingTask(undefined);
    setIsModalOpen(true);
  };

  const handleSaveTask = (taskData: Omit<Task, 'id' | 'createdAt'>) => {
    if (editingTask) {
      updateTask(editingTask.id, taskData);
    } else {
      addTask(taskData);
    }
    setIsModalOpen(false);
    setEditingTask(undefined);
  };

  const handleEditTask = (task: Task) => {
    setEditingTask(task);
    setSelectedDate(new Date(task.date));
    setIsModalOpen(true);
  };

  const handleDeleteTask = (taskId: string) => {
    deleteTask(taskId);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingTask(undefined);
  };

  if (!isAuthenticated) {
    return <Login onLogin={handleLogin} error={loginError} />;
  }

  const tasksForSelectedDate = selectedDate ? getTasksForDate(selectedDate) : [];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-gray-100">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 shadow-sm sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-blue-600">
                <svg className="h-6 w-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Agenda SUNASS</h1>
                <p className="text-sm text-gray-600">
                  Sistema de Gestión de Tareas
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-600">
                Bienvenido, <span className="font-semibold">{currentUser}</span>
              </span>
              <button
                onClick={logout}
                className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <LogOut className="h-4 w-4" />
                Salir
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Calendario */}
          <div className="lg:col-span-2">
            <AgendaCalendar
              selectedDate={selectedDate}
              onSelectDate={handleSelectDate}
              hasTasks={hasTasks}
            />
          </div>

          {/* Panel de Tareas */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-gray-900">
                {selectedDate ? 'Tareas del Día' : 'Selecciona un Día'}
              </h2>
              {selectedDate && (
                <button
                  onClick={() => {
                    setEditingTask(undefined);
                    setIsModalOpen(true);
                  }}
                  className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-md"
                >
                  <Plus className="h-4 w-4" />
                  Nueva
                </button>
              )}
            </div>

            {selectedDate ? (
              <TaskList
                tasks={tasksForSelectedDate}
                onEdit={handleEditTask}
                onDelete={handleDeleteTask}
              />
            ) : (
              <div className="bg-white rounded-xl shadow-md p-8 text-center border border-gray-100">
                <p className="text-gray-500">
                  Haz clic en un día del calendario para ver o agregar tareas
                </p>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Modal de Tarea */}
      {selectedDate && (
        <TaskModal
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          onSave={handleSaveTask}
          selectedDate={selectedDate}
          existingTask={editingTask}
        />
      )}
    </div>
  );
}

export default App;

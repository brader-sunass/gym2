import { useState } from 'react';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon } from 'lucide-react';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameDay, isToday, addMonths, subMonths } from 'date-fns';
import { es } from 'date-fns/locale';

interface AgendaCalendarProps {
  selectedDate: Date | null;
  onSelectDate: (date: Date) => void;
  hasTasks: (date: Date) => boolean;
}

export function AgendaCalendar({ selectedDate, onSelectDate, hasTasks }: AgendaCalendarProps) {
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(currentMonth);
  
  // Obtener todos los días del mes
  const daysInMonth = eachDayOfInterval({ start: monthStart, end: monthEnd });
  
  // Calcular días de relleno al inicio
  const startDayOfWeek = monthStart.getDay();
  const paddingDays = startDayOfWeek === 0 ? 6 : startDayOfWeek - 1;

  const previousMonth = () => setCurrentMonth(subMonths(currentMonth, 1));
  const nextMonth = () => setCurrentMonth(addMonths(currentMonth, 1));

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
      {/* Header del Calendario */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-4">
        <div className="flex items-center justify-between">
          <button
            onClick={previousMonth}
            className="p-2 hover:bg-white/10 rounded-lg transition-colors"
            aria-label="Mes anterior"
          >
            <ChevronLeft className="h-5 w-5 text-white" />
          </button>
          
          <div className="flex items-center gap-2 text-white">
            <CalendarIcon className="h-5 w-5" />
            <h2 className="text-xl font-semibold capitalize">
              {format(currentMonth, 'MMMM yyyy', { locale: es })}
            </h2>
          </div>
          
          <button
            onClick={nextMonth}
            className="p-2 hover:bg-white/10 rounded-lg transition-colors"
            aria-label="Mes siguiente"
          >
            <ChevronRight className="h-5 w-5 text-white" />
          </button>
        </div>
      </div>

      {/* Días de la semana */}
      <div className="grid grid-cols-7 bg-gray-50 border-b border-gray-200">
        {['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'].map((day) => (
          <div
            key={day}
            className="py-3 text-center text-sm font-semibold text-gray-600"
          >
            {day}
          </div>
        ))}
      </div>

      {/* Grid de días */}
      <div className="grid grid-cols-7 p-2 gap-1">
        {/* Días de relleno */}
        {Array.from({ length: paddingDays }).map((_, index) => (
          <div key={`padding-${index}`} className="aspect-square" />
        ))}
        
        {/* Días del mes */}
        {daysInMonth.map((day) => {
          const isSelected = selectedDate && isSameDay(day, selectedDate);
          const isCurrentDay = isToday(day);
          const hasTasksOnDay = hasTasks(day);
          
          return (
            <button
              key={day.toISOString()}
              onClick={() => onSelectDate(day)}
              className={`
                aspect-square p-2 rounded-lg text-sm font-medium transition-all
                hover:bg-blue-50 hover:scale-105 relative
                ${isSelected 
                  ? 'bg-blue-600 text-white shadow-md hover:bg-blue-700' 
                  : isCurrentDay
                  ? 'bg-blue-100 text-blue-900 ring-2 ring-blue-600'
                  : 'text-gray-700'
                }
              `}
            >
              <span className="relative z-10">{format(day, 'd')}</span>
              
              {/* Indicador de tareas */}
              {hasTasksOnDay && (
                <div className={`
                  absolute bottom-1 left-1/2 transform -translate-x-1/2
                  w-1.5 h-1.5 rounded-full
                  ${isSelected ? 'bg-white' : 'bg-blue-600'}
                `} />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Dumbbell } from 'lucide-react';
import { Button } from './ui/Button';
import { cn, getDaysInMonth, formatDate } from '@/lib/utils';

interface CalendarProps {
  selectedDate: Date | null;
  onSelectDate: (date: Date) => void;
  hasWorkout: (date: Date) => boolean;
}

const DAYS_OF_WEEK = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
const MONTHS = [
  'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
  'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
];

export function Calendar({ selectedDate, onSelectDate, hasWorkout }: CalendarProps) {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const today = new Date();

  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();
  const days = getDaysInMonth(year, month);

  const previousMonth = () => {
    setCurrentMonth(new Date(year, month - 1, 1));
  };

  const nextMonth = () => {
    setCurrentMonth(new Date(year, month + 1, 1));
  };

  const isToday = (date: Date) => {
    return formatDate(date) === formatDate(today);
  };

  const isSelected = (date: Date) => {
    return selectedDate && formatDate(date) === formatDate(selectedDate);
  };

  const isCurrentMonth = (date: Date) => {
    return date.getMonth() === month;
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-foreground">
          {MONTHS[month]} {year}
        </h2>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="icon"
            onClick={previousMonth}
            aria-label="Mes anterior"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={nextMonth}
            aria-label="Mes siguiente"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="bg-card rounded-lg border shadow-sm overflow-hidden">
        {/* Days of week header */}
        <div className="grid grid-cols-7 border-b bg-muted/50">
          {DAYS_OF_WEEK.map((day) => (
            <div
              key={day}
              className="p-3 text-center text-sm font-semibold text-muted-foreground"
            >
              {day}
            </div>
          ))}
        </div>

        {/* Calendar days */}
        <div className="grid grid-cols-7">
          {days.map((date, index) => {
            const dateHasWorkout = hasWorkout(date);
            const isTodayDate = isToday(date);
            const isSelectedDate = isSelected(date);
            const isInCurrentMonth = isCurrentMonth(date);

            return (
              <button
                key={index}
                onClick={() => onSelectDate(date)}
                className={cn(
                  'relative min-h-[80px] p-2 border-b border-r transition-colors',
                  'hover:bg-accent focus:outline-none focus:ring-2 focus:ring-ring focus:ring-inset',
                  !isInCurrentMonth && 'bg-muted/30 text-muted-foreground',
                  isSelectedDate && 'bg-primary/10 ring-2 ring-primary ring-inset',
                  index % 7 === 6 && 'border-r-0'
                )}
              >
                <div className="flex flex-col h-full">
                  <span
                    className={cn(
                      'inline-flex items-center justify-center w-7 h-7 rounded-full text-sm font-medium mb-1',
                      isTodayDate && 'bg-primary text-primary-foreground',
                      !isTodayDate && isInCurrentMonth && 'text-foreground',
                      !isTodayDate && !isInCurrentMonth && 'text-muted-foreground'
                    )}
                  >
                    {date.getDate()}
                  </span>
                  
                  {dateHasWorkout && (
                    <div className="flex items-center justify-center mt-auto">
                      <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-primary/20 text-primary">
                        <Dumbbell className="h-3 w-3" />
                        <span className="text-xs font-medium">Entrenamiento</span>
                      </div>
                    </div>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

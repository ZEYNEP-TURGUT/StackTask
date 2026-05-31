import React from 'react';
import { Task, TaskStatus, TaskCategory } from '../types/task';
import { Calendar, Clock, Edit2, Trash2, CheckCircle2, Circle, AlertTriangle } from 'lucide-react';
import { format, differenceInDays, isPast, isToday } from 'date-fns';

interface TaskCardProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (id: number) => void;
  onStatusChange: (id: number, status: string) => void;
}

const statusColors = {
  [TaskStatus.PENDING]: 'bg-yellow-100 text-yellow-800 border-yellow-200',
  [TaskStatus.IN_PROGRESS]: 'bg-blue-100 text-blue-800 border-blue-200',
  [TaskStatus.COMPLETED]: 'bg-green-100 text-green-800 border-green-200',
  [TaskStatus.CANCELLED]: 'bg-gray-100 text-gray-800 border-gray-200',
};

const categoryColors = {
  [TaskCategory.WORK]: 'bg-blue-100 text-blue-800 border-blue-200',
  [TaskCategory.PERSONAL]: 'bg-purple-100 text-purple-800 border-purple-200',
  [TaskCategory.SHOPPING]: 'bg-pink-100 text-pink-800 border-pink-200',
  [TaskCategory.HEALTH]: 'bg-green-100 text-green-800 border-green-200',
  [TaskCategory.EDUCATION]: 'bg-indigo-100 text-indigo-800 border-indigo-200',
  [TaskCategory.OTHER]: 'bg-gray-100 text-gray-800 border-gray-200',
};

const statusLabels = {
  [TaskStatus.PENDING]: 'Beklemede',
  [TaskStatus.IN_PROGRESS]: 'Devam Ediyor',
  [TaskStatus.COMPLETED]: 'Tamamlandı',
  [TaskStatus.CANCELLED]: 'İptal Edildi',
};

const categoryLabels = {
  [TaskCategory.WORK]: 'İş',
  [TaskCategory.PERSONAL]: 'Kişisel',
  [TaskCategory.SHOPPING]: 'Alışveriş',
  [TaskCategory.HEALTH]: 'Sağlık',
  [TaskCategory.EDUCATION]: 'Eğitim',
  [TaskCategory.OTHER]: 'Diğer',
};

export const TaskCard: React.FC<TaskCardProps> = ({
  task,
  onEdit,
  onDelete,
  onStatusChange,
}) => {
  const isCompleted = task.status === TaskStatus.COMPLETED;
  
  // Deadline uyarı kontrolü
  const getDeadlineAlert = () => {
    if (!task.dueDate || isCompleted) return null;
    
    const dueDate = new Date(task.dueDate);
    const daysUntilDue = differenceInDays(dueDate, new Date());
    
    if (isPast(dueDate) && !isToday(dueDate)) {
      return { level: 'overdue', color: 'border-red-500 bg-red-50', text: 'Süresi dolmuş' };
    } else if (isToday(dueDate)) {
      return { level: 'today', color: 'border-orange-500 bg-orange-50', text: 'Bugün son gün' };
    } else if (daysUntilDue <= 3) {
      return { level: 'soon', color: 'border-yellow-500 bg-yellow-50', text: `${daysUntilDue} gün kaldı` };
    }
    
    return null;
  };

  const deadlineAlert = getDeadlineAlert();

  return (
    <div className={`group relative bg-white rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-all duration-200 overflow-hidden ${isCompleted ? 'opacity-75' : ''} ${deadlineAlert ? deadlineAlert.color : ''}`}>
      {/* Status indicator line */}
      <div className={`absolute top-0 left-0 right-0 h-1 ${
        isCompleted ? 'bg-emerald-500' : 
        task.status === TaskStatus.IN_PROGRESS ? 'bg-blue-500' : 
        task.status === TaskStatus.PENDING ? 'bg-yellow-500' : 
        'bg-gray-300'
      }`}></div>

      <div className="p-5">
        {/* Header: Checkbox + Title */}
        <div className="flex items-start gap-3 mb-3">
          <button
            onClick={() => onStatusChange(task.id, isCompleted ? 'PENDING' : 'COMPLETED')}
            className="mt-0.5 flex-shrink-0 p-1 rounded-md hover:bg-gray-100 transition-colors duration-150"
            aria-label={isCompleted ? 'Tamamlanmadı olarak işaretle' : 'Tamamlandı olarak işaretle'}
          >
            {isCompleted ? (
              <CheckCircle2 size={20} className="text-emerald-600" />
            ) : (
              <Circle size={20} className="text-gray-400" />
            )}
          </button>
          <div className="flex-1 min-w-0">
            <h3 className={`text-base font-semibold text-gray-900 leading-tight mb-1 ${isCompleted ? 'line-through text-gray-500' : ''}`}>
              {task.title}
            </h3>
          </div>
          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            <button
              onClick={() => onEdit(task)}
              className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-all duration-150"
              title="Düzenle"
              aria-label="Görevi düzenle"
            >
              <Edit2 size={16} />
            </button>
            <button
              onClick={() => onDelete(task.id)}
              className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-all duration-150"
              title="Sil"
              aria-label="Görevi sil"
            >
              <Trash2 size={16} />
            </button>
          </div>
        </div>

        {/* Description */}
        {task.description && (
          <p className="text-sm text-gray-600 mb-4 line-clamp-2 leading-relaxed pl-8">
            {task.description}
          </p>
        )}

        {/* Tags */}
        <div className="flex flex-wrap items-center gap-2 mb-4 pl-8">
          <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium ${statusColors[task.status]}`}>
            {statusLabels[task.status]}
          </span>
          <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium ${categoryColors[task.category]}`}>
            {categoryLabels[task.category]}
          </span>
        </div>

        {/* Date & Time */}
        {task.dueDate && (
          <div className={`flex items-center gap-2 text-xs font-medium pl-8 ${
            deadlineAlert ? 'text-red-700' : 'text-gray-500'
          }`}>
            <div className="flex items-center gap-1.5">
              <Calendar size={13} className="flex-shrink-0" />
              <span>{format(new Date(task.dueDate), 'dd MMM yyyy')}</span>
            </div>
            {task.dueTime && (
              <>
                <span className="text-gray-300">•</span>
                <div className="flex items-center gap-1">
                  <Clock size={12} className="flex-shrink-0" />
                  <span>{task.dueTime.substring(0, 5)}</span>
                </div>
              </>
            )}
            {deadlineAlert && (
              <span className="ml-auto flex items-center gap-1 text-red-600 font-semibold">
                <AlertTriangle size={12} />
                <span>{deadlineAlert.text}</span>
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

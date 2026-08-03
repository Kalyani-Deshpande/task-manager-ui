import { Task } from '../types';
import { tasksApi } from '../services/api';

interface Props {
  task: Task;
  onUpdate: () => void;
  onDelete: () => void;
}

const statusColors: Record<string, string> = {
  Todo: 'bg-gray-100 text-gray-700',
  InProgress: 'bg-blue-100 text-blue-700',
  Done: 'bg-green-100 text-green-700',
  Cancelled: 'bg-red-100 text-red-700',
};

const priorityColors: Record<string, string> = {
  Low: 'bg-green-50 text-green-600 border border-green-200',
  Medium: 'bg-yellow-50 text-yellow-600 border border-yellow-200',
  High: 'bg-orange-50 text-orange-600 border border-orange-200',
  Critical: 'bg-red-50 text-red-600 border border-red-200',
};

const nextStatus: Record<string, string> = {
  Todo: 'InProgress',
  InProgress: 'Done',
  Done: 'Cancelled',
  Cancelled: 'Todo',
};

const statusEmoji: Record<string, string> = {
  Todo: '📋',
  InProgress: '⚡',
  Done: '✅',
  Cancelled: '❌',
};

export default function TaskCard({ task, onUpdate, onDelete }: Props) {
  const handleStatusChange = async () => {
    try {
      await tasksApi.updateStatus(task.id, nextStatus[task.status]);
      onUpdate();
    } catch (err) {
      console.error('Failed to update status', err);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Delete this task?')) return;
    try {
      await tasksApi.delete(task.id);
      onDelete();
    } catch (err) {
      console.error('Failed to delete task', err);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 hover:shadow-md transition">

      {/* Header */}
      <div className="flex items-start justify-between gap-2 mb-3">
        <h3 className="font-semibold text-gray-800 text-sm leading-snug">
          {task.title}
        </h3>
        <button
          onClick={handleDelete}
          className="text-gray-300 hover:text-red-400 transition text-lg leading-none flex-shrink-0"
          title="Delete task"
        >
          ×
        </button>
      </div>

      {/* Description */}
      {task.description && (
        <p className="text-gray-500 text-xs mb-3 line-clamp-2">
          {task.description}
        </p>
      )}

      {/* Badges */}
      <div className="flex flex-wrap gap-2 mb-4">
        <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${statusColors[task.status]}`}>
          {statusEmoji[task.status]} {task.status}
        </span>
        <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${priorityColors[task.priority]}`}>
          {task.priority}
        </span>
      </div>

      {/* Due date */}
      {task.dueDate && (
        <p className="text-xs text-gray-400 mb-3">
          📅 Due: {new Date(task.dueDate).toLocaleDateString()}
        </p>
      )}

      {/* Action */}
      <button
        onClick={handleStatusChange}
        className="w-full text-xs bg-indigo-50 hover:bg-indigo-100 text-indigo-600 font-medium py-1.5 rounded-lg transition"
      >
        Move to {nextStatus[task.status]} →
      </button>
    </div>
  );
}
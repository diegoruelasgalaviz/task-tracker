// task card component - shows task info with status controls
import { Task } from '@/types';

interface TaskCardProps {
  task: Task;
  projectName: string;
  onStatusChange: (taskId: number, status: 'todo' | 'in_progress' | 'done') => void;
  onDelete: (taskId: number) => void;
  isUpdating: boolean;
}

function getStatusColor(status: string) {
  switch (status) {
    case 'todo':
      return 'bg-gray-100 text-gray-800';
    case 'in_progress':
      return 'bg-blue-100 text-blue-800';
    case 'done':
      return 'bg-green-100 text-green-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
}

export default function TaskCard({ task, projectName, onStatusChange, onDelete, isUpdating }: TaskCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-sm border p-6">
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-900 mb-1">{task.title}</h3>
          <p className="text-sm text-gray-600 mb-2">{projectName}</p>
          {task.description && (
            <p className="text-gray-700 mb-3">{task.description}</p>
          )}
          <div className="flex items-center space-x-4 text-sm text-gray-500">
            {task.assignee && <span>Assigned to: {task.assignee}</span>}
            <span>Updated: {new Date(task.updatedAt).toLocaleDateString()}</span>
          </div>
        </div>
        <div className="flex items-center space-x-3">
          <select
            value={task.status}
            onChange={(e) => onStatusChange(task.id, e.target.value as 'todo' | 'in_progress' | 'done')}
            disabled={isUpdating}
            className={`px-3 py-1 rounded-full text-sm font-medium border-0 ${getStatusColor(task.status)}`}
          >
            <option value="todo">To Do</option>
            <option value="in_progress">In Progress</option>
            <option value="done">Done</option>
          </select>
          <button
            onClick={() => onDelete(task.id)}
            className="text-red-600 hover:text-red-800 p-1"
            title="Delete task"
          >
            {/* trash icon from heroicons */}
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 011-1z" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
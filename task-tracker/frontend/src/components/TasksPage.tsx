'use client';

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { Task, Project, CreateTaskRequest, TaskFilters as TaskFiltersType } from '@/types';
import { apiClient } from '@/lib/api';
import Loading from './Loading';
import ErrorMessage from './ErrorMessage';
import TaskCard from './TaskCard';
import CreateTaskForm from './CreateTaskForm';
import TaskFilters from './TaskFilters';

export default function TasksPage() {
  const searchParams = useSearchParams();
  const initialProjectId = searchParams.get('projectId');

  const [tasks, setTasks] = useState<Task[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [filters, setFilters] = useState<TaskFiltersType>({
    projectId: initialProjectId ? parseInt(initialProjectId) : undefined,
  });

  // Form state
  const [newTask, setNewTask] = useState<CreateTaskRequest>({
    title: '',
    description: '',
    projectId: filters.projectId || 0,
    assignee: '',
  });
  const [creating, setCreating] = useState(false);
  const [updatingTasks, setUpdatingTasks] = useState<Set<number>>(new Set());

  useEffect(() => {
    loadData();
  }, [filters]);

  const loadData = async () => {
    try {
      setLoading(true);
      setError(null);

      const [tasksData, projectsData] = await Promise.all([
        apiClient.getTasks(filters),
        apiClient.getProjects()
      ]);

      setTasks(tasksData);
      setProjects(projectsData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load data');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTask = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTask.title.trim() || !newTask.projectId) return;

    try {
      setCreating(true);
      const createdTask = await apiClient.createTask(newTask);
      setTasks(prev => [createdTask, ...prev]);
      setNewTask({
        title: '',
        description: '',
        projectId: filters.projectId || 0,
        assignee: '',
      });
      setShowCreateForm(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create task');
    } finally {
      setCreating(false);
    }
  };

  const handleStatusChange = async (taskId: number, newStatus: 'todo' | 'in_progress' | 'done') => {
    try {
      setUpdatingTasks(prev => new Set(prev).add(taskId));
      const updatedTask = await apiClient.updateTaskStatus(taskId, { status: newStatus });
      setTasks(prev => prev.map(task =>
        task.id === taskId ? updatedTask : task
      ));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update task status');
    } finally {
      setUpdatingTasks(prev => {
        const newSet = new Set(prev);
        newSet.delete(taskId);
        return newSet;
      });
    }
  };

  const handleDeleteTask = async (taskId: number) => {
    if (!confirm('Are you sure you want to delete this task?')) return;

    try {
      await apiClient.deleteTask(taskId);
      setTasks(prev => prev.filter(task => task.id !== taskId));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete task');
    }
  };

  const handleFilterChange = (newFilters: Partial<TaskFiltersType>) => {
    setFilters(prev => ({ ...prev, ...newFilters }));
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'todo': return 'bg-gray-100 text-gray-800';
      case 'in_progress': return 'bg-blue-100 text-blue-800';
      case 'done': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getProjectName = (projectId: number) => {
    const project = projects.find(p => p.id === projectId);
    return project?.name || 'Unknown Project';
  };

  if (loading) {
    return <Loading message="Loading tasks..." />;
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Tasks</h1>
        <button
          onClick={() => setShowCreateForm(!showCreateForm)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md font-medium"
        >
          {showCreateForm ? 'Cancel' : 'Create Task'}
        </button>
      </div>

      {error && (
        <div className="mb-6">
          <ErrorMessage message={error} onRetry={loadData} />
        </div>
      )}

      {/* dont show filtes when projectForm because its confusing*/}
      {!showCreateForm ? (
        <TaskFilters
          projects={projects}
          filters={filters}
          onFilterChange={handleFilterChange}
        />
      ) : (
        <CreateTaskForm
          projects={projects}
          newTask={newTask}
          setNewTask={setNewTask}
          onSubmit={handleCreateTask}
          onCancel={() => {
            setShowCreateForm(false);
            setNewTask({
              title: '',
              description: '',
              projectId: filters.projectId || 0,
              assignee: '',
            });
          }}
          creating={creating}
        />
      )}

      {/* Tasks */}
      <div className="space-y-4">
        {tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            projectName={getProjectName(task.projectId)}
            onStatusChange={handleStatusChange}
            onDelete={handleDeleteTask}
            isUpdating={updatingTasks.has(task.id)}
          />
        ))}
      </div>

      {tasks.length === 0 && !loading && (
        <div className="text-center py-12">
          <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
          </svg>
          <h3 className="mt-2 text-sm font-medium text-gray-900">No tasks found</h3>
          <p className="mt-1 text-sm text-gray-500">
            {filters.projectId || filters.status
              ? 'Try adjusting your filters or create a new task.'
              : 'Get started by creating your first task.'
            }
          </p>
        </div>
      )}
    </div>
  );
}
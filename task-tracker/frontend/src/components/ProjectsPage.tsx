'use client';

// projects page - shows em all
// TODO: search/filter would be nice

import { useState, useEffect } from 'react';
import { Project, CreateProjectRequest } from '@/types';
import { apiClient } from '@/lib/api';
import Loading from './Loading';
import ErrorMessage from './ErrorMessage';
import ProjectCard from './ProjectCard';
import CreateProjectForm from './CreateProjectForm';

export default function ProjectsPage() {
  // all the state stuff
  const [stuff, setStuff] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [projectInput, setProjectInput] = useState('');
  const [isCreating, setIsCreating] = useState(false);

  // load stuff when component mounts
  useEffect(() => {
    getStuff();
  }, []);

  // fetch the projects
  const getStuff = async () => {
    try {
      setIsLoading(true);
      setErrorMsg(null);
      const data = await apiClient.getProjects();
      setStuff(data);
    } catch (err) {
      // handle errors
      const msg = err instanceof Error ? err.message : 'Failed to load stuff';
      setErrorMsg(msg);
    } finally {
      setIsLoading(false);
    }
  };

  // create new project
  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!projectInput.trim()) return;

    try {
      setIsCreating(true);
      const payload: CreateProjectRequest = {
        name: projectInput.trim(),
      };
      const newProj = await apiClient.createProject(payload);
      setStuff(prev => [newProj, ...prev]);
      setProjectInput('');
      setShowForm(false);
    } catch (err) {
      const errorTxt = err instanceof Error ? err.message : 'Couldnt create project';
      setErrorMsg(errorTxt);
    } finally {
      setIsCreating(false);
    }
  };

  // show loading if still fetching
  if (isLoading) {
    return <Loading message="Getting projects..." />;
  }

  return (
    <div>
      {/* header with title and create button */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Projects</h1>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md font-medium"
        >
          {showForm ? 'Cancel' : 'New Project'}
        </button>
      </div>

      {/* show error if there is one */}
      {errorMsg && (
        <div className="mb-6">
          <ErrorMessage message={errorMsg} onRetry={getStuff} />
        </div>
      )}

      {/* project form toogle */}
      {showForm ? (
        <CreateProjectForm
          projectName={projectInput}
          setProjectName={setProjectInput}
          onSubmit={handleCreate}
          onCancel={() => {
            setShowForm(false);
            setProjectInput('');
          }}
          isCreating={isCreating}
        />
      ) : (
        <>
          {/* project grid */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {stuff.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>

          {/* empty state */}
          {stuff.length === 0 && !isLoading && (
            <div className="text-center">
              <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"></path>
              </svg>
              <h3 className="mt-2 text-sm font-medium text-gray-900">No projects</h3>
              <p className="mt-1 text-sm text-gray-500">Get started by creating a new project.</p>
            </div>
          )}
        </>
      )}
    </div>
  );
}
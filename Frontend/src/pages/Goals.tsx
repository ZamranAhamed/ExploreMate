import React, { useState } from 'react';
import {
  Flag,
  Calendar,
  Trophy,
  PlusCircle,
  Edit2,
  Trash2,
  CheckCircle,
  Circle,
  X,
} from 'lucide-react';

type GoalStatus = 'in-progress' | 'completed' | 'planned';

type TravelTask = {
  id: string;
  text: string;
  completed: boolean;
};

type TravelGoal = {
  id: string;
  title: string;
  description: string;
  deadline: string;
  status: GoalStatus;
  progress: number;
  tasks: TravelTask[];
};

const initialGoals: TravelGoal[] = [];

const Goals: React.FC = () => {
  const [goals, setGoals] = useState<TravelGoal[]>(initialGoals);
  const [activeFilter, setActiveFilter] = useState<GoalStatus | 'all'>('all');

  const [isGoalModalOpen, setIsGoalModalOpen] = useState(false);
  const [formMode, setFormMode] = useState<'add' | 'edit'>('add');
  const [editingGoal, setEditingGoal] = useState<TravelGoal | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    deadline: '',
  });

  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [taskGoalId, setTaskGoalId] = useState<string | null>(null);
  const [taskText, setTaskText] = useState('');

  const filteredGoals = goals.filter(
    (goal) => activeFilter === 'all' || goal.status === activeFilter
  );

  const calculateProgress = (tasks: TravelTask[]) => {
    const completed = tasks.filter((t) => t.completed).length;
    return tasks.length === 0 ? 0 : Math.round((completed / tasks.length) * 100);
  };

  const toggleTaskStatus = (goalId: string, taskId: string) => {
    setGoals((prevGoals) =>
      prevGoals.map((goal) => {
        if (goal.id !== goalId) return goal;
        const updatedTasks = goal.tasks.map((task) =>
          task.id === taskId ? { ...task, completed: !task.completed } : task
        );
        const progress = calculateProgress(updatedTasks);
        const status =
          progress === 100 ? 'completed' : progress > 0 ? 'in-progress' : 'planned';
        return { ...goal, tasks: updatedTasks, progress, status };
      })
    );
  };

  const openAddGoalModal = () => {
    setFormMode('add');
    setFormData({ title: '', description: '', deadline: '' });
    setIsGoalModalOpen(true);
  };

  const openEditGoalModal = (goal: TravelGoal) => {
    setFormMode('edit');
    setEditingGoal(goal);
    setFormData({
      title: goal.title,
      description: goal.description,
      deadline: goal.deadline,
    });
    setIsGoalModalOpen(true);
  };

  const handleGoalFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const { title, description, deadline } = formData;
    if (!title || !description || !deadline) return;

    if (formMode === 'add') {
      const newGoal: TravelGoal = {
        id: `goal-${Date.now()}`,
        title,
        description,
        deadline,
        status: 'planned',
        progress: 0,
        tasks: [],
      };
      setGoals([newGoal, ...goals]);
    } else if (formMode === 'edit' && editingGoal) {
      setGoals((prevGoals) =>
        prevGoals.map((g) =>
          g.id === editingGoal.id ? { ...g, title, description, deadline } : g
        )
      );
    }

    setIsGoalModalOpen(false);
    setEditingGoal(null);
    setFormData({ title: '', description: '', deadline: '' });
  };

  const handleDeleteGoal = (goalId: string) => {
    if (window.confirm('Are you sure you want to delete this goal?')) {
      setGoals(goals.filter((goal) => goal.id !== goalId));
    }
  };

  const openAddTaskModal = (goalId: string) => {
    setTaskGoalId(goalId);
    setTaskText('');
    setIsTaskModalOpen(true);
  };

  const handleTaskFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!taskText || !taskGoalId) return;

    setGoals((prevGoals) =>
      prevGoals.map((goal) => {
        if (goal.id !== taskGoalId) return goal;
        const updatedTasks = [
          ...goal.tasks,
          { id: `task-${Date.now()}`, text: taskText, completed: false },
        ];
        const progress = calculateProgress(updatedTasks);
        const status =
          progress === 100 ? 'completed' : progress > 0 ? 'in-progress' : 'planned';
        return { ...goal, tasks: updatedTasks, progress, status };
      })
    );

    setTaskGoalId(null);
    setTaskText('');
    setIsTaskModalOpen(false);
  };

  return (
    <div className="max-w-4xl mx-auto px-4">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Travel Goals</h1>
          <p className="text-gray-600">
            Set personal travel challenges and track your progress
          </p>
        </div>
        <button
          onClick={openAddGoalModal}
          className="mt-4 md:mt-0 bg-teal-600 hover:bg-teal-700 text-white px-5 py-2 rounded-lg font-medium flex items-center justify-center transition-colors"
        >
          <PlusCircle className="h-5 w-5 mr-2" />
          New Goal
        </button>
      </div>

      {/* Filter tabs */}
      <div className="flex border-b border-gray-200 mb-8">
        {(['all', 'in-progress', 'completed', 'planned'] as const).map((filter) => (
          <button
            key={filter}
            onClick={() => setActiveFilter(filter)}
            className={`px-6 py-3 font-medium text-sm ${
              activeFilter === filter
                ? 'text-teal-600 border-b-2 border-teal-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            {filter === 'all'
              ? 'All Goals'
              : filter === 'in-progress'
              ? 'In Progress'
              : filter.charAt(0).toUpperCase() + filter.slice(1)}
          </button>
        ))}
      </div>

      {filteredGoals.length > 0 ? (
        <div className="space-y-6">
          {filteredGoals.map((goal) => (
            <div
              key={goal.id}
              className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100"
            >
              <div className="p-6">
                <div className="flex justify-between items-start">
                  <h3 className="text-xl font-semibold text-gray-900">{goal.title}</h3>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => openEditGoalModal(goal)}
                      className="p-1 text-gray-400 hover:text-teal-600 rounded-full hover:bg-gray-100"
                    >
                      <Edit2 className="h-5 w-5" />
                    </button>
                    <button
                      onClick={() => handleDeleteGoal(goal.id)}
                      className="p-1 text-gray-400 hover:text-red-600 rounded-full hover:bg-gray-100"
                    >
                      <Trash2 className="h-5 w-5" />
                    </button>
                  </div>
                </div>
                <p className="mt-2 text-gray-600">{goal.description}</p>
                <div className="mt-4 flex flex-wrap gap-4">
                  <div className="flex items-center text-gray-500 text-sm">
                    <Calendar className="h-4 w-4 mr-1" />
                    <span>Deadline: {new Date(goal.deadline).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center text-gray-500 text-sm">
                    <Flag className="h-4 w-4 mr-1" />
                    <span>
                      Status:{' '}
                      <span
                        className={`ml-1 font-medium ${
                          goal.status === 'completed'
                            ? 'text-green-600'
                            : goal.status === 'in-progress'
                            ? 'text-amber-600'
                            : 'text-blue-600'
                        }`}
                      >
                        {goal.status === 'in-progress'
                          ? 'In Progress'
                          : goal.status === 'completed'
                          ? 'Completed'
                          : 'Planned'}
                      </span>
                    </span>
                  </div>
                </div>

                <div className="mt-4">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-sm font-medium text-gray-700">Progress</span>
                    <span className="text-sm font-medium text-gray-700">
                      {goal.progress}%
                    </span>
                  </div>
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        goal.status === 'completed'
                          ? 'bg-green-500'
                          : goal.status === 'in-progress'
                          ? 'bg-amber-500'
                          : 'bg-blue-500'
                      }`}
                      style={{ width: `${goal.progress}%` }}
                    ></div>
                  </div>
                </div>

                {/* Tasks */}
                <div className="mt-6">
                  <h4 className="font-medium text-gray-900 mb-2">Tasks</h4>
                  <ul className="space-y-2">
                    {goal.tasks.map((task) => (
                      <li key={task.id} className="flex items-start">
                        <button
                          onClick={() => toggleTaskStatus(goal.id, task.id)}
                          className="flex-shrink-0 mt-0.5"
                        >
                          {task.completed ? (
                            <CheckCircle className="h-5 w-5 text-teal-600" />
                          ) : (
                            <Circle className="h-5 w-5 text-gray-400" />
                          )}
                        </button>
                        <span
                          className={`ml-2 ${
                            task.completed
                              ? 'line-through text-gray-500'
                              : 'text-gray-700'
                          }`}
                        >
                          {task.text}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <button
                    onClick={() => openAddTaskModal(goal.id)}
                    className="mt-4 text-sm text-teal-600 hover:underline"
                  >
                    + Add Task
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-gray-50 rounded-lg">
          <div className="bg-white inline-flex p-4 rounded-full shadow-sm mb-4">
            <Flag className="h-8 w-8 text-gray-400" />
          </div>
          <h3 className="text-xl font-semibold text-gray-800 mb-2">No goals found</h3>
          <p className="text-gray-600 max-w-md mx-auto">
            {activeFilter === 'all'
              ? "You haven't created any travel goals yet."
              : `You don't have any ${activeFilter} goals.`}
          </p>
          <button
            onClick={openAddGoalModal}
            className="mt-6 px-6 py-2 bg-teal-600 hover:bg-teal-700 text-white rounded-lg font-medium inline-flex items-center"
          >
            <PlusCircle className="h-5 w-5 mr-2" />
            Create Your First Goal
          </button>
        </div>
      )}

      {/* Goal Modal */}
      {isGoalModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md relative">
            <button
              className="absolute top-3 right-3 text-gray-400 hover:text-gray-600"
              onClick={() => setIsGoalModalOpen(false)}
            >
              <X className="h-5 w-5" />
            </button>
            <h2 className="text-xl font-semibold mb-4">
              {formMode === 'add' ? 'Add New Goal' : 'Edit Goal'}
            </h2>
            <form onSubmit={handleGoalFormSubmit}>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Title
                </label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full border rounded px-3 py-2"
                  required
                />
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Description
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full border rounded px-3 py-2"
                  required
                />
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Deadline
                </label>
                <input
                  type="date"
                  value={formData.deadline}
                  onChange={(e) => setFormData({ ...formData, deadline: e.target.value })}
                  className="w-full border rounded px-3 py-2"
                  required
                />
              </div>
              <div className="flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setIsGoalModalOpen(false)}
                  className="px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-teal-600 text-white rounded hover:bg-teal-700"
                >
                  {formMode === 'add' ? 'Add Goal' : 'Save Changes'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Task Modal */}
      {isTaskModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md relative">
            <button
              className="absolute top-3 right-3 text-gray-400 hover:text-gray-600"
              onClick={() => setIsTaskModalOpen(false)}
            >
              <X className="h-5 w-5" />
            </button>
            <h2 className="text-xl font-semibold mb-4">Add New Task</h2>
            <form onSubmit={handleTaskFormSubmit}>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Task Name
                </label>
                <input
                  type="text"
                  value={taskText}
                  onChange={(e) => setTaskText(e.target.value)}
                  className="w-full border rounded px-3 py-2"
                  required
                />
              </div>
              <div className="flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setIsTaskModalOpen(false)}
                  className="px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-teal-600 text-white rounded hover:bg-teal-700"
                >
                  Add Task
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Goals;

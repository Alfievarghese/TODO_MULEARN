import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { CheckSquare, Sparkles, Terminal } from 'lucide-react';
import TaskStats from './components/TaskStats';
import TaskForm from './components/TaskForm';
import TaskItem from './components/TaskItem';
import TaskFilters from './components/TaskFilters';

const DEFAULT_TASKS = [
  {
    id: 1,
    title: 'Explore TaskFlow dashboard 🚀',
    description: 'Welcome! Try creating a task, filtering the lists, and toggling completion.',
    priority: 'medium',
    category: 'work',
    completed: false,
    createdAt: new Date().toISOString()
  },
  {
    id: 2,
    title: 'Complete Mulearn Task A',
    description: 'Build an interactive React To-Do list with category filters and stats.',
    priority: 'high',
    category: 'work',
    completed: true,
    createdAt: new Date(Date.now() - 3600000).toISOString()
  }
];

export default function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('taskflow_tasks');
    return saved ? JSON.parse(saved) : DEFAULT_TASKS;
  });

  const [editingTask, setEditingTask] = useState(null);
  
  // Filter and Search states
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [sortBy, setSortBy] = useState('newest');

  // Save tasks to LocalStorage on change
  useEffect(() => {
    localStorage.setItem('taskflow_tasks', JSON.stringify(tasks));
  }, [tasks]);

  // Handle Save (Create or Edit Update)
  const handleSaveTask = (taskData) => {
    if (editingTask) {
      setTasks(prev => prev.map(t => t.id === taskData.id ? taskData : t));
      setEditingTask(null);
    } else {
      setTasks(prev => [taskData, ...prev]);
    }
  };

  // Toggle Completion
  const handleToggleComplete = (id) => {
    setTasks(prev => {
      const updated = prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t);
      
      // Celebrate if completing a task makes all tasks completed
      const total = updated.length;
      const completed = updated.filter(t => t.completed).length;
      if (total > 0 && completed === total) {
        triggerConfetti();
      }
      return updated;
    });
  };

  // Celebrate with confetti
  const triggerConfetti = () => {
    confetti({
      particleCount: 120,
      spread: 80,
      origin: { y: 0.6 },
      colors: ['#00f0ff', '#bd00ff', '#ff0055', '#ff8c00', '#39ff14']
    });
  };

  // Delete Task
  const handleDeleteTask = (id) => {
    setTasks(prev => prev.filter(t => t.id !== id));
    if (editingTask && editingTask.id === id) {
      setEditingTask(null);
    }
  };

  // Start Editing
  const handleStartEdit = (task) => {
    setEditingTask(task);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Filter & Sort tasks
  const filteredTasks = tasks.filter(task => {
    const matchesSearch = task.title.toLowerCase().includes(search.toLowerCase()) ||
                          (task.description && task.description.toLowerCase().includes(search.toLowerCase()));
    const matchesStatus = statusFilter === 'all' || 
                          (statusFilter === 'active' && !task.completed) ||
                          (statusFilter === 'completed' && task.completed);
    const matchesCategory = categoryFilter === 'all' || task.category === categoryFilter;
    const matchesPriority = priorityFilter === 'all' || task.priority === priorityFilter;

    return matchesSearch && matchesStatus && matchesCategory && matchesPriority;
  });

  const priorityWeight = { high: 3, medium: 2, low: 1 };

  const sortedTasks = [...filteredTasks].sort((a, b) => {
    if (sortBy === 'newest') {
      return new Date(b.createdAt) - new Date(a.createdAt);
    }
    if (sortBy === 'oldest') {
      return new Date(a.createdAt) - new Date(b.createdAt);
    }
    if (sortBy === 'priority-desc') {
      return priorityWeight[b.priority] - priorityWeight[a.priority];
    }
    if (sortBy === 'priority-asc') {
      return priorityWeight[a.priority] - priorityWeight[b.priority];
    }
    return 0;
  });

  return (
    <div className="container">
      {/* Header section */}
      <header style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        borderBottom: '1px solid var(--border-cyber)', 
        paddingBottom: '24px', 
        flexWrap: 'wrap', 
        gap: '16px' 
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ 
            background: 'rgba(0, 240, 255, 0.1)', 
            width: '42px', 
            height: '42px', 
            border: '1px solid var(--neon-cyan)',
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center', 
            boxShadow: '0 0 10px var(--neon-cyan-glow)' 
          }}>
            <Terminal size={20} color="var(--neon-cyan)" />
          </div>
          <div>
            <h1 style={{ 
              fontFamily: 'var(--font-display)',
              fontSize: '1.6rem', 
              fontWeight: 700, 
              margin: 0, 
              display: 'flex', 
              alignItems: 'center', 
              gap: '8px' 
            }}>
              <span className="gradient-text">TASKFLOW //</span>
              <span style={{ 
                fontSize: '0.6rem', 
                fontFamily: 'var(--font-mono)', 
                background: 'rgba(189, 0, 255, 0.15)', 
                color: 'var(--neon-purple)', 
                border: '1px solid rgba(189, 0, 255, 0.3)', 
                padding: '1px 6px', 
                fontWeight: 'bold' 
              }}>
                DB_LOC
              </span>
            </h1>
            <p style={{ fontSize: '0.78rem', fontFamily: 'var(--font-mono)', color: 'var(--text-dim)' }}>
              [System: Online] // [Directory: Mulearn_Task_A]
            </p>
          </div>
        </div>

        {/* Action Button/Date */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
          <span style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', color: 'var(--text-dark)', fontWeight: 700 }}>
            [TIMESTAMP: {new Date().toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' }).toUpperCase().replace(/ /g, '_')}]
          </span>
          <button
            onClick={triggerConfetti}
            className="cyber-btn"
            style={{
              padding: '8px 12px',
              fontSize: '0.75rem',
              '--btn-color': 'var(--neon-purple)',
              '--btn-glow': 'var(--neon-purple-glow)'
            }}
          >
            <Sparkles size={13} /> Celebration.exe
          </button>
        </div>
      </header>

      {/* Main Content Grid */}
      <div className="app-grid">
        
        {/* Sidebar Controls */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <TaskForm 
            onSave={handleSaveTask} 
            taskToEdit={editingTask} 
            onCancel={() => setEditingTask(null)} 
          />
          <TaskStats tasks={tasks} />
        </div>

        {/* Main List Section */}
        <main style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <TaskFilters
            search={search}
            setSearch={setSearch}
            statusFilter={statusFilter}
            setStatusFilter={setStatusFilter}
            categoryFilter={categoryFilter}
            setCategoryFilter={setCategoryFilter}
            priorityFilter={priorityFilter}
            setPriorityFilter={setPriorityFilter}
            sortBy={sortBy}
            setSortBy={setSortBy}
          />

          {/* Task List Container */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <AnimatePresence mode="popLayout">
              {sortedTasks.length > 0 ? (
                sortedTasks.map(task => (
                  <TaskItem
                    key={task.id}
                    task={task}
                    onToggleComplete={handleToggleComplete}
                    onEdit={handleStartEdit}
                    onDelete={handleDeleteTask}
                  />
                ))
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.2 }}
                  className="cyber-panel"
                  style={{
                    '--accent-color': 'var(--neon-green)',
                    '--accent-glow': 'var(--neon-green-glow)',
                    '--accent-rgb': '57, 255, 20',
                    padding: '48px 24px',
                    textAlign: 'center',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '16px'
                  }}
                >
                  <div style={{ 
                    width: '56px', 
                    height: '56px', 
                    border: '1px solid var(--neon-green)',
                    background: 'rgba(57, 255, 20, 0.05)',
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center', 
                    color: 'var(--neon-green)',
                    boxShadow: '0 0 10px var(--neon-green-glow)'
                  }}>
                    <CheckSquare size={26} />
                  </div>
                  <div>
                    <h4 style={{ 
                      fontFamily: 'var(--font-display)', 
                      fontSize: '1rem', 
                      fontWeight: 700, 
                      color: 'var(--text-bright)', 
                      marginBottom: '4px',
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em'
                    }}>
                      [DATA_LOG: TELEMETRY_CLEAR]
                    </h4>
                    <p style={{ fontSize: '0.78rem', fontFamily: 'var(--font-mono)', color: 'var(--text-dim)', maxWidth: '300px', margin: '0 auto' }}>
                      No nodes matched the active filter queries. Adjust inputs or push a new task to the stack.
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </main>
        
      </div>
    </div>
  );
}

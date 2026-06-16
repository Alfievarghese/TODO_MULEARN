import React, { useState, useEffect } from 'react';
import { Plus, Check, X, Tag, AlertTriangle, FileText } from 'lucide-react';

const CATEGORIES = [
  { value: 'work', label: 'Work // Core' },
  { value: 'personal', label: 'Personal // Life' },
  { value: 'shopping', label: 'Shopping // Supply' },
  { value: 'fitness', label: 'Fitness // Health' },
  { value: 'ideas', label: 'Ideas // Brainstorm' }
];

const PRIORITIES = [
  { value: 'low', label: 'Priority: Low' },
  { value: 'medium', label: 'Priority: Medium' },
  { value: 'high', label: 'Priority: High' }
];

export default function TaskForm({ onSave, taskToEdit, onCancel }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('medium');
  const [category, setCategory] = useState('work');
  const [error, setError] = useState(false);

  useEffect(() => {
    if (taskToEdit) {
      setTitle(taskToEdit.title);
      setDescription(taskToEdit.description || '');
      setPriority(taskToEdit.priority || 'medium');
      setCategory(taskToEdit.category || 'work');
    } else {
      resetForm();
    }
  }, [taskToEdit]);

  const resetForm = () => {
    setTitle('');
    setDescription('');
    setPriority('medium');
    setCategory('work');
    setError(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) {
      setError(true);
      return;
    }

    onSave({
      id: taskToEdit ? taskToEdit.id : Date.now(),
      title: title.trim(),
      description: description.trim(),
      priority,
      category,
      completed: taskToEdit ? taskToEdit.completed : false,
      createdAt: taskToEdit ? taskToEdit.createdAt : new Date().toISOString()
    });

    resetForm();
  };

  return (
    <form 
      onSubmit={handleSubmit} 
      className="cyber-panel"
      style={{
        '--accent-color': 'var(--neon-purple)',
        '--accent-glow': 'var(--neon-purple-glow)',
        '--accent-rgb': '189, 0, 255',
        display: 'flex',
        flexDirection: 'column',
        gap: '16px'
      }}
    >
      <h3 style={{ 
        fontFamily: 'var(--font-display)', 
        fontSize: '1rem', 
        fontWeight: 700, 
        color: 'var(--text-bright)', 
        borderBottom: '1px solid var(--border-cyber)', 
        paddingBottom: '12px',
        display: 'flex', 
        alignItems: 'center', 
        gap: '8px',
        letterSpacing: '0.05em',
        textTransform: 'uppercase'
      }}>
        <span style={{ display: 'inline-block', width: '6px', height: '6px', background: 'var(--neon-purple)', boxShadow: '0 0 8px var(--neon-purple)' }}></span>
        {taskToEdit ? 'Task_Editor' : 'Create_Task'}
      </h3>

      {/* Task Title Input */}
      <div>
        <label style={{ display: 'block', fontSize: '0.72rem', fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--text-dim)', marginBottom: '6px', textTransform: 'uppercase' }}>
          [Task_Title]
        </label>
        <input
          type="text"
          placeholder="e.g. Sync server configurations"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            if (e.target.value.trim()) setError(false);
          }}
          style={{
            borderColor: error ? 'var(--neon-rose)' : '#1e293b',
            boxShadow: error ? '0 0 8px var(--neon-rose-glow)' : 'none'
          }}
        />
        {error && (
          <span style={{ fontSize: '0.72rem', color: 'var(--neon-rose)', fontFamily: 'var(--font-mono)', marginTop: '4px', display: 'block' }}>
            ! Input parameter required.
          </span>
        )}
      </div>

      {/* Description Input */}
      <div>
        <label style={{ display: 'block', fontSize: '0.72rem', fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--text-dim)', marginBottom: '6px', textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: '4px' }}>
          [Description]
        </label>
        <textarea
          placeholder="Append task metadata details here..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows="3"
          style={{
            width: '100%',
            padding: '12px 16px',
            background: '#0d0f14',
            border: '1px solid #1e293b',
            color: 'var(--text-bright)',
            fontSize: '0.88rem',
            fontFamily: 'var(--font-mono)',
            outline: 'none',
            resize: 'none',
            transition: 'var(--transition-cyber)'
          }}
          onFocus={(e) => {
            e.target.style.borderColor = 'var(--neon-purple)';
            e.target.style.boxShadow = '0 0 8px var(--neon-purple-glow)';
          }}
          onBlur={(e) => {
            e.target.style.borderColor = '#1e293b';
            e.target.style.boxShadow = 'none';
          }}
        />
      </div>

      {/* Category & Priority Row */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
        {/* Category */}
        <div>
          <label style={{ display: 'block', fontSize: '0.72rem', fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--text-dim)', marginBottom: '6px', textTransform: 'uppercase' }}>
            [Category]
          </label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            style={{
              '--accent-color': 'var(--neon-purple)',
              '--accent-glow': 'var(--neon-purple-glow)'
            }}
          >
            {CATEGORIES.map(cat => (
              <option key={cat.value} value={cat.value}>
                {cat.label}
              </option>
            ))}
          </select>
        </div>

        {/* Priority */}
        <div>
          <label style={{ display: 'block', fontSize: '0.72rem', fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--text-dim)', marginBottom: '6px', textTransform: 'uppercase' }}>
            [Priority]
          </label>
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            style={{
              '--accent-color': 'var(--neon-purple)',
              '--accent-glow': 'var(--neon-purple-glow)'
            }}
          >
            {PRIORITIES.map(prio => (
              <option key={prio.value} value={prio.value}>
                {prio.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Buttons */}
      <div style={{ display: 'flex', gap: '10px', marginTop: '8px' }}>
        {taskToEdit && onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="cyber-btn cyber-btn-secondary"
            style={{ flex: 1 }}
          >
            <X size={14} /> Cancel
          </button>
        )}
        <button
          type="submit"
          className="cyber-btn"
          style={{
            flex: 2,
            '--btn-color': 'var(--neon-purple)',
            '--btn-glow': 'var(--neon-purple-glow)'
          }}
        >
          {taskToEdit ? (
            <>
              <Check size={14} /> Sync_Update
            </>
          ) : (
            <>
              <Plus size={14} /> Push_Task
            </>
          )}
        </button>
      </div>
    </form>
  );
}

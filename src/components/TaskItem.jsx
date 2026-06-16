import React from 'react';
import { motion } from 'framer-motion';
import { Edit2, Trash2, Briefcase, User, ShoppingCart, Activity, Lightbulb, Calendar } from 'lucide-react';

const CATEGORY_MAP = {
  work: { icon: Briefcase, color: 'var(--neon-purple)', label: 'Core_Core' },
  personal: { icon: User, color: 'var(--neon-purple)', label: 'Personal_Life' },
  shopping: { icon: ShoppingCart, color: '#ec4899', label: 'Supply_Stock' },
  fitness: { icon: Activity, color: 'var(--neon-green)', label: 'Health_Sync' },
  ideas: { icon: Lightbulb, color: 'var(--neon-orange)', label: 'Brainstorm' }
};

const PRIORITY_ACCENTS = {
  low: { color: 'var(--neon-cyan)', glow: 'var(--neon-cyan-glow)', rgb: '0, 240, 255' },
  medium: { color: 'var(--neon-orange)', glow: 'var(--neon-orange-glow)', rgb: '255, 140, 0' },
  high: { color: 'var(--neon-rose)', glow: 'var(--neon-rose-glow)', rgb: '255, 0, 85' }
};

export default function TaskItem({ task, onToggleComplete, onEdit, onDelete }) {
  const { icon: CategoryIcon, color: catColor, label: catLabel } = CATEGORY_MAP[task.category] || { icon: Lightbulb, color: 'var(--text-dim)', label: 'Generic' };
  
  // Choose accent based on state
  let accent = PRIORITY_ACCENTS[task.priority] || PRIORITY_ACCENTS.medium;
  if (task.completed) {
    accent = { color: 'var(--neon-green)', glow: 'var(--neon-green-glow)', rgb: '57, 255, 20' };
  }

  // Create a unique tech node ID from timestamp
  const nodeId = task.id.toString().slice(-4);

  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    return date.toLocaleDateString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.2 }}
      className="cyber-panel"
      style={{
        '--accent-color': accent.color,
        '--accent-glow': accent.glow,
        '--accent-rgb': accent.rgb,
        padding: '20px',
        display: 'flex',
        alignItems: 'flex-start',
        gap: '16px',
        position: 'relative',
        background: task.completed ? 'rgba(9, 11, 16, 0.4)' : 'var(--panel-bg)'
      }}
    >
      
      {/* Node Index label on top right */}
      <span style={{
        position: 'absolute',
        top: '6px',
        right: '12px',
        fontSize: '0.62rem',
        fontFamily: 'var(--font-mono)',
        color: task.completed ? 'var(--neon-green)' : 'var(--text-dark)',
        fontWeight: 'bold'
      }}>
        [NODE_{nodeId}]
      </span>

      {/* Styled Crosshair Checkbox */}
      <div style={{ marginTop: '4px' }}>
        <label className="custom-checkbox">
          <input
            type="checkbox"
            checked={task.completed}
            onChange={() => onToggleComplete(task.id)}
          />
          <span className="checkmark"></span>
        </label>
      </div>

      {/* Task Info */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          
          {/* Task Title */}
          <h4
            style={{
              fontSize: '1rem',
              fontFamily: 'var(--font-display)',
              fontWeight: 600,
              color: task.completed ? 'var(--text-dark)' : 'var(--text-bright)',
              textDecoration: task.completed ? 'line-through' : 'none',
              transition: 'var(--transition-cyber)',
              wordBreak: 'break-word',
              lineHeight: 1.3
            }}
          >
            {task.title}
          </h4>
          
          {/* Task Description */}
          {task.description && (
            <p
              style={{
                fontSize: '0.85rem',
                color: task.completed ? 'rgba(143, 160, 181, 0.3)' : 'var(--text-dim)',
                textDecoration: task.completed ? 'line-through' : 'none',
                transition: 'var(--transition-cyber)',
                wordBreak: 'break-word',
                whiteSpace: 'pre-wrap'
              }}
            >
              {task.description}
            </p>
          )}
        </div>

        {/* Technical Metadata badging */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center', marginTop: '4px' }}>
          
          {/* Category Badging */}
          <span 
            className="badge" 
            style={{ 
              background: 'rgba(9, 11, 16, 0.5)',
              color: catColor,
              borderColor: 'rgba(30, 41, 59, 0.5)'
            }}
          >
            <CategoryIcon size={11} />
            {catLabel}
          </span>

          {/* Priority Badging */}
          {!task.completed && (
            <span className={`badge badge-${task.priority}`}>
              {task.priority}
            </span>
          )}

          {/* Completion Stamp */}
          {task.completed && (
            <span className="badge" style={{ background: 'rgba(57, 255, 20, 0.05)', color: 'var(--neon-green)', borderColor: 'rgba(57, 255, 20, 0.2)' }}>
              [SYNCED_DONE]
            </span>
          )}

          {/* Timestamp */}
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '0.68rem', fontFamily: 'var(--font-mono)', color: 'var(--text-dark)' }}>
            <Calendar size={11} />
            {formatDate(task.createdAt)}
          </span>
        </div>
      </div>

      {/* Action panel buttons */}
      <div style={{ display: 'flex', gap: '6px', marginLeft: '12px', marginTop: '2px' }}>
        
        {/* Edit Button */}
        {!task.completed && (
          <button
            onClick={() => onEdit(task)}
            style={{
              background: '#0d0f14',
              border: '1px solid #1e293b',
              padding: '6px 8px',
              color: 'var(--text-dim)',
              cursor: 'pointer',
              transition: 'var(--transition-cyber)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
            title="Edit Task"
            onMouseOver={(e) => {
              e.currentTarget.style.borderColor = 'var(--neon-purple)';
              e.currentTarget.style.color = 'var(--neon-purple)';
              e.currentTarget.style.boxShadow = '0 0 6px var(--neon-purple-glow)';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.borderColor = '#1e293b';
              e.currentTarget.style.color = 'var(--text-dim)';
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            <Edit2 size={12} />
          </button>
        )}

        {/* Delete Button */}
        <button
          onClick={() => onDelete(task.id)}
          style={{
            background: '#0d0f14',
            border: '1px solid #1e293b',
            padding: '6px 8px',
            color: 'var(--text-dim)',
            cursor: 'pointer',
            transition: 'var(--transition-cyber)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
          title="Delete Task"
          onMouseOver={(e) => {
            e.currentTarget.style.borderColor = 'var(--neon-rose)';
            e.currentTarget.style.color = 'var(--neon-rose)';
            e.currentTarget.style.boxShadow = '0 0 6px var(--neon-rose-glow)';
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.borderColor = '#1e293b';
            e.currentTarget.style.color = 'var(--text-dim)';
            e.currentTarget.style.boxShadow = 'none';
          }}
        >
          <Trash2 size={12} />
        </button>
        
      </div>
    </motion.div>
  );
}

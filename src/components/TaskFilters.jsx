import React from 'react';
import { Search, Filter, ArrowUpDown } from 'lucide-react';

const CATEGORIES = [
  { value: 'all', label: '[All Categories]' },
  { value: 'work', label: 'Work // Core' },
  { value: 'personal', label: 'Personal // Life' },
  { value: 'shopping', label: 'Shopping // Supply' },
  { value: 'fitness', label: 'Fitness // Health' },
  { value: 'ideas', label: 'Ideas // Brainstorm' }
];

const PRIORITIES = [
  { value: 'all', label: '[All Priorities]' },
  { value: 'low', label: 'Priority: Low' },
  { value: 'medium', label: 'Priority: Medium' },
  { value: 'high', label: 'Priority: High' }
];

const SORT_OPTIONS = [
  { value: 'newest', label: 'Sort: Newest First' },
  { value: 'oldest', label: 'Sort: Oldest First' },
  { value: 'priority-desc', label: 'Sort: Priority (H -> L)' },
  { value: 'priority-asc', label: 'Sort: Priority (L -> H)' }
];

export default function TaskFilters({
  search,
  setSearch,
  statusFilter,
  setStatusFilter,
  categoryFilter,
  setCategoryFilter,
  priorityFilter,
  setPriorityFilter,
  sortBy,
  setSortBy
}) {
  return (
    <div 
      className="cyber-panel" 
      style={{ 
        '--accent-color': 'var(--neon-cyan)',
        '--accent-glow': 'var(--neon-cyan-glow)',
        '--accent-rgb': '0, 240, 255',
        display: 'flex', 
        flexDirection: 'column', 
        gap: '18px' 
      }}
    >
      
      {/* Search Input */}
      <div style={{ position: 'relative' }}>
        <input
          type="text"
          placeholder="[Query: Enter keyword search...]"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ paddingLeft: '44px' }}
        />
        <Search
          size={16}
          style={{
            position: 'absolute',
            left: '16px',
            top: '50%',
            transform: 'translateY(-50%)',
            color: 'var(--text-dim)',
            pointerEvents: 'none'
          }}
        />
      </div>

      {/* Row of filters */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '16px' }}>
        
        {/* Status selection */}
        <div>
          <label style={{ display: 'block', fontSize: '0.72rem', fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--text-dim)', marginBottom: '8px', textTransform: 'uppercase' }}>
            [Filter_Status]
          </label>
          <div style={{ display: 'flex', gap: '8px' }}>
            {['all', 'active', 'completed'].map((status) => {
              const isActive = statusFilter === status;
              return (
                <button
                  key={status}
                  onClick={() => setStatusFilter(status)}
                  className="cyber-btn"
                  style={{
                    flex: 1,
                    padding: '8px 10px',
                    fontSize: '0.75rem',
                    background: isActive ? 'var(--neon-cyan)' : 'transparent',
                    color: isActive ? '#000000' : 'var(--neon-cyan)',
                    boxShadow: isActive ? '0 0 10px var(--neon-cyan-glow)' : 'none',
                    '--btn-color': 'var(--neon-cyan)',
                    '--btn-glow': 'var(--neon-cyan-glow)'
                  }}
                >
                  {status}
                </button>
              );
            })}
          </div>
        </div>

        {/* Dropdowns row */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
          {/* Category Dropdown */}
          <div>
            <label style={{ display: 'block', fontSize: '0.72rem', fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--text-dim)', marginBottom: '6px', textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: '4px' }}>
              <Filter size={10} /> Category
            </label>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              style={{
                '--accent-color': 'var(--neon-cyan)',
                '--accent-glow': 'var(--neon-cyan-glow)'
              }}
            >
              {CATEGORIES.map(cat => (
                <option key={cat.value} value={cat.value}>
                  {cat.label}
                </option>
              ))}
            </select>
          </div>

          {/* Priority Dropdown */}
          <div>
            <label style={{ display: 'block', fontSize: '0.72rem', fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--text-dim)', marginBottom: '6px', textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: '4px' }}>
              <Filter size={10} /> Priority
            </label>
            <select
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value)}
              style={{
                '--accent-color': 'var(--neon-cyan)',
                '--accent-glow': 'var(--neon-cyan-glow)'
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

        {/* Sorting Dropdown */}
        <div>
          <label style={{ display: 'block', fontSize: '0.72rem', fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--text-dim)', marginBottom: '6px', textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: '4px' }}>
            <ArrowUpDown size={10} /> Sort Order
          </label>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            style={{
              '--accent-color': 'var(--neon-cyan)',
              '--accent-glow': 'var(--neon-cyan-glow)'
            }}
          >
            {SORT_OPTIONS.map(opt => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

      </div>

    </div>
  );
}

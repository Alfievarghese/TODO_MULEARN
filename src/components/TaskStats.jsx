import React from 'react';
import { CheckCircle2, Clock, ListTodo, AlertTriangle } from 'lucide-react';

export default function TaskStats({ tasks }) {
  const total = tasks.length;
  const completed = tasks.filter(t => t.completed).length;
  const pending = total - completed;
  const highPriority = tasks.filter(t => !t.completed && t.priority === 'high').length;
  
  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;
  
  // SVG Progress Ring calculations
  const radius = 35;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <div 
      className="cyber-panel" 
      style={{ 
        '--accent-color': 'var(--neon-cyan)',
        '--accent-glow': 'var(--neon-cyan-glow)',
        '--accent-rgb': '0, 240, 255',
        display: 'flex', 
        flexDirection: 'column', 
        gap: '20px' 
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
        justifyContent: 'space-between',
        letterSpacing: '0.05em',
        textTransform: 'uppercase'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ display: 'inline-block', width: '6px', height: '6px', background: 'var(--neon-cyan)', boxShadow: '0 0 8px var(--neon-cyan)' }}></span>
          System_Telemetry
        </div>
        <span style={{ 
          fontSize: '0.62rem', 
          fontFamily: 'var(--font-mono)', 
          background: 'rgba(0, 240, 255, 0.1)', 
          color: 'var(--neon-cyan)', 
          padding: '1px 6px', 
          border: '1px solid rgba(0, 240, 255, 0.2)' 
        }}>
          ONLINE
        </span>
      </h3>
      
      {/* HUD Circular Progress */}
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', margin: '5px 0' }}>
        <div style={{ position: 'relative', width: '96px', height: '96px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          
          {/* Futuristic Bracket Ornaments */}
          <div style={{ position: 'absolute', top: 0, left: 0, fontSize: '0.75rem', fontFamily: 'var(--font-mono)', color: 'var(--neon-cyan)', opacity: 0.5 }}>[</div>
          <div style={{ position: 'absolute', bottom: 0, right: 0, fontSize: '0.75rem', fontFamily: 'var(--font-mono)', color: 'var(--neon-cyan)', opacity: 0.5 }}>]</div>
          
          <svg width="90" height="90" viewBox="0 0 90 90" style={{ transform: 'rotate(-90deg)' }}>
            {/* Dark background track */}
            <circle
              cx="45"
              cy="45"
              r={radius}
              fill="transparent"
              stroke="#0d0f14"
              strokeWidth="4"
              strokeDasharray="4 2" // Tech dash effect
            />
            {/* Glowing active progress */}
            <circle
              cx="45"
              cy="45"
              r={radius}
              fill="transparent"
              stroke="var(--neon-cyan)"
              strokeWidth="4"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="square"
              style={{ 
                transition: 'stroke-dashoffset 0.6s ease',
                filter: 'drop-shadow(0 0 4px var(--neon-cyan-glow))'
              }}
            />
          </svg>
          <div style={{ position: 'absolute', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <span style={{ fontSize: '1.25rem', fontFamily: 'var(--font-display)', fontWeight: 700, color: 'var(--text-bright)' }}>{percentage}%</span>
            <span style={{ fontSize: '0.58rem', fontFamily: 'var(--font-mono)', color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Complete</span>
          </div>
        </div>
      </div>

      {/* Grid of Stats Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
        
        <div style={{ background: '#0b0c10', padding: '12px', border: '1px solid #1e293b', position: 'relative' }}>
          <div style={{ position: 'absolute', top: '4px', right: '4px', width: '4px', height: '4px', background: 'var(--neon-cyan)' }}></div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-dim)', marginBottom: '4px' }}>
            <ListTodo size={13} />
            <span style={{ fontSize: '0.68rem', fontFamily: 'var(--font-mono)', fontWeight: 700, textTransform: 'uppercase' }}>Total</span>
          </div>
          <p style={{ fontSize: '1.3rem', fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--text-bright)' }}>{total}</p>
        </div>

        <div style={{ background: '#0b0c10', padding: '12px', border: '1px solid #1e293b', position: 'relative' }}>
          <div style={{ position: 'absolute', top: '4px', right: '4px', width: '4px', height: '4px', background: 'var(--neon-green)' }}></div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--neon-green)', marginBottom: '4px' }}>
            <CheckCircle2 size={13} />
            <span style={{ fontSize: '0.68rem', fontFamily: 'var(--font-mono)', fontWeight: 700, textTransform: 'uppercase' }}>Done</span>
          </div>
          <p style={{ fontSize: '1.3rem', fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--neon-green)' }}>{completed}</p>
        </div>

        <div style={{ background: '#0b0c10', padding: '12px', border: '1px solid #1e293b', position: 'relative' }}>
          <div style={{ position: 'absolute', top: '4px', right: '4px', width: '4px', height: '4px', background: 'var(--neon-orange)' }}></div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--neon-orange)', marginBottom: '4px' }}>
            <Clock size={13} />
            <span style={{ fontSize: '0.68rem', fontFamily: 'var(--font-mono)', fontWeight: 700, textTransform: 'uppercase' }}>Active</span>
          </div>
          <p style={{ fontSize: '1.3rem', fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--neon-orange)' }}>{pending}</p>
        </div>

        <div style={{ background: '#0b0c10', padding: '12px', border: '1px solid #1e293b', position: 'relative' }}>
          <div style={{ position: 'absolute', top: '4px', right: '4px', width: '4px', height: '4px', background: highPriority > 0 ? 'var(--neon-rose)' : 'var(--text-dark)' }}></div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: highPriority > 0 ? 'var(--neon-rose)' : 'var(--text-dim)', marginBottom: '4px' }}>
            <AlertTriangle size={13} />
            <span style={{ fontSize: '0.68rem', fontFamily: 'var(--font-mono)', fontWeight: 700, textTransform: 'uppercase' }}>Urgent</span>
          </div>
          <p style={{ 
            fontSize: '1.3rem', 
            fontFamily: 'var(--font-mono)', 
            fontWeight: 700, 
            color: highPriority > 0 ? 'var(--neon-rose)' : 'var(--text-bright)' 
          }}>{highPriority}</p>
        </div>
        
      </div>
    </div>
  );
}

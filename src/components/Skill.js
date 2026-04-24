import React from 'react';

const Skill = ({ name, level, icon, color }) => {
  return (
    <div 
      style={{
        backgroundColor: '#1e293b',
        padding: '20px',
        borderRadius: '12px',
        border: '1px solid rgba(255,255,255,0.05)',
        transition: 'all 0.3s ease',
        cursor: 'default'
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = color;
        e.currentTarget.style.transform = 'translateY(-3px)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = 'rgba(255,255,255,0.05)';
        e.currentTarget.style.transform = 'translateY(0)';
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
        <div style={{ color: color }}>{icon}</div>
        <span style={{ color: '#f8fafc', fontWeight: 'bold' }}>{name}</span>
      </div>
      
      {/* Barre de progression */}
      <div style={{ height: '6px', backgroundColor: '#0f172a', borderRadius: '3px', overflow: 'hidden' }}>
        <div style={{ 
          height: '100%', 
          width: `${level}%`, 
          backgroundColor: color,
          borderRadius: '3px',
          transition: 'width 1s ease-in-out'
        }} />
      </div>
    </div>
  );
};

export default Skill;
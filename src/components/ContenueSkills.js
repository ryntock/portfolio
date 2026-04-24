import React from 'react';
import Skill from './Skill';
import { Code2, Database, Layout, Terminal } from 'lucide-react';

const ContenueSkills = () => {
  const categories = [
    {
      title: "Frontend",
      icon: <Layout size={20} />,
      skills: [
        { name: "React", level: 90, color: "#61dafb", icon: <Code2 size={18} /> },
        { name: "JavaScript", level: 85, color: "#f7df1e", icon: <Code2 size={18} /> },
        { name: "CSS / Tailwind", level: 80, color: "#38bdf8", icon: <Layout size={18} /> }
      ]
    },
    {
      title: "Backend & Data",
      icon: <Database size={20} />,
      skills: [
        { name: "Node.js", level: 75, color: "#68a063", icon: <Terminal size={18} /> },
        { name: "SQL / NoSQL", level: 70, color: "#f29111", icon: <Database size={18} /> }
      ]
    }
  ];

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <h2 style={{ color: '#61dafb', marginBottom: '40px' }}>Compétences Techniques</h2>

      {categories.map((cat, idx) => (
        <div key={idx} style={{ marginBottom: '40px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px', color: '#94a3b8' }}>
            {cat.icon}
            <h3 style={{ margin: 0, textTransform: 'uppercase', fontSize: '0.9rem', letterSpacing: '1px' }}>
              {cat.title}
            </h3>
          </div>

          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
            gap: '15px' 
          }}>
            {cat.skills.map((s, i) => (
              <Skill key={i} {...s} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default ContenueSkills;
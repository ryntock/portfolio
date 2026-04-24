import React from 'react';
import { Mail, Linkedin, Github, MapPin, Send } from 'lucide-react';

const Contact = () => {
  const contactMethods = [
    {
      icon: <Mail size={24} />,
      label: "Email",
      value: "marwan.ben@email.com",
      link: "mailto:marwan.ben@email.com",
      color: "#ef4444"
    },
    {
      icon: <Linkedin size={24} />,
      label: "LinkedIn",
      value: "linkedin.com/in/marwan",
      link: "https://linkedin.com",
      color: "#0077b5"
    },
    {
      icon: <Github size={24} />,
      label: "GitHub",
      value: "github.com/marwan",
      link: "https://github.com",
      color: "#f8fafc"
    },
    {
      icon: <MapPin size={24} />,
      label: "Localisation",
      value: "Paris, France",
      link: null,
      color: "#22c55e"
    }
  ];

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <h2 style={{ color: '#61dafb', marginBottom: '10px' }}>Contact</h2>
      <p style={{ color: '#94a3b8', marginBottom: '40px' }}>
        N'hésitez pas à me contacter pour toute opportunité ou collaboration.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px' }}>
        {contactMethods.map((item, index) => (
          <a 
            key={index}
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              textDecoration: 'none',
              backgroundColor: '#1e293b',
              padding: '20px',
              borderRadius: '16px',
              display: 'flex',
              alignItems: 'center',
              gap: '15px',
              border: '1px solid rgba(255,255,255,0.05)',
              transition: 'all 0.3s ease',
              cursor: item.link ? 'pointer' : 'default'
            }}
            onMouseEnter={(e) => {
              if(item.link) {
                e.currentTarget.style.transform = 'translateY(-5px)';
                e.currentTarget.style.backgroundColor = '#243347';
                e.currentTarget.style.borderColor = item.color;
              }
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.backgroundColor = '#1e293b';
              e.currentTarget.style.borderColor = 'rgba(255,255,255,0.05)';
            }}
          >
            <div style={{ color: item.color, display: 'flex' }}>
              {item.icon}
            </div>
            <div>
              <div style={{ color: '#94a3b8', fontSize: '0.8rem', fontWeight: 'bold', textTransform: 'uppercase' }}>
                {item.label}
              </div>
              <div style={{ color: '#f8fafc', fontWeight: '500' }}>
                {item.value}
              </div>
            </div>
          </a>
        ))}
      </div>

      {/* Un petit bouton d'action rapide en bas */}
      <div style={{ marginTop: '60px', textAlign: 'center', padding: '40px', backgroundColor: '#61dafb11', borderRadius: '20px', border: '1px dashed #61dafb44' }}>
        <h3 style={{ color: '#f8fafc', marginBottom: '15px' }}>Travaillons ensemble !</h3>
        <a 
          href="mailto:marwan.ben@email.com"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '10px',
            backgroundColor: '#61dafb',
            color: '#0f172a',
            padding: '12px 30px',
            borderRadius: '30px',
            fontWeight: 'bold',
            textDecoration: 'none',
            transition: 'transform 0.2s'
          }}
          onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
          onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
        >
          <Send size={18} />
          Envoyer un message
        </a>
      </div>
    </div>
  );
};

export default Contact;
import logo from './logo.svg';
import './App.css';
import Experience from './components/Experience'; // Change le "e" en "E" ici aussi
import Skill from './components/Skill';
import React, { useState , useEffect } from 'react'; // On importe le "State"
import maPhoto from './assets/photo-profil.jpg';
import {Star} from 'lucide-react' ;
import ExperienceList from './components/ExperienceList';
import Contact from './components/Contact';
import ContenueSkills from './components/ContenueSkills';


function App() {

// Petit style rapide pour les boutons de navigation
const navButtonStyle = {
  background: 'none',
  border: 'none',
  color: '#94a3b8',
  textAlign: 'left',
  padding: '10px 15px',
  cursor: 'pointer',
  fontSize: '1rem',
  borderRadius: '8px',
  transition: 'all 0.3s'
};

// Par défaut, on affiche les expériences
const [activeSection, setActiveSection] = useState('experiences');

// Fonction pour afficher le bon contenu
const renderContent = () => {
  switch (activeSection) {
    case 'experiences':
      return <ExperienceList />;
    case 'skills':
      return <ContenueSkills />;
    case 'contact':
      return <Contact />;
    default:
      return <ExperienceList />;
  }
};

// Fonction pour gérer le style du bouton actif
const getNavStyle = (isActive) => ({
  background: isActive ? '#61dafb22' : 'none',
  color: isActive ? '#61dafb' : '#94a3b8',
  border: 'none',
  padding: '12px 20px',
  textAlign: 'left',
  cursor: 'pointer',
  borderRadius: '8px',
  fontWeight: isActive ? 'bold' : 'normal',
  transition: 'all 0.3s'
});

  return (
    <div style={{ display: 'flex', height: '100vh', width: '100vw', overflow: 'hidden' }}>
      
      {/* SIDEBAR */}
      <nav style={{ width: '280px', backgroundColor: '#1e293b', padding: '40px 20px', flexShrink: 0 }}>
        <img src={maPhoto} style={{ width: '80px', height: '80px', borderRadius: '50%', marginBottom: '20px', border: '2px solid #61dafb' }} />

        <h2 style={{ color: 'white', marginBottom: '40px' }}>MARWAN BEN AOUIDA</h2>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <button 
            onClick={() => setActiveSection('experiences')}
            style={getNavStyle(activeSection === 'experiences')}
          >
            Expériences
          </button>
          <button 
            onClick={() => setActiveSection('skills')}
            style={getNavStyle(activeSection === 'skills')}
          >
            Compétences
          </button>
          <button 
            onClick={() => setActiveSection('contact')}
            style={getNavStyle(activeSection === 'contact')}
          >
            Contact
          </button>
        </div>
      </nav>
      
      {/* CONTENU DYNAMIQUE */}
      <main style={{ flexGrow: 1, overflowY: 'auto', overflowX: 'hidden', backgroundColor: '#0f172a' }}>
        {renderContent()}
      </main>

    </div>
  );

}
export default App;
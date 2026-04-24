import { Star } from 'lucide-react';

function Experience({ poste, entreprise, periode, missions, id, isFavori, onToggleFavori }) {
  return (
    // Dans Experience.js, modifie le style de la div principale
  <div 
  onMouseEnter={(e) => {
    e.currentTarget.style.width = '100vw';
    e.currentTarget.style.marginLeft = 'calc(-50vw + 50%)';
    e.currentTarget.style.borderRadius = '0px';
    e.currentTarget.style.backgroundColor = '#243347';
  }}
  onMouseLeave={(e) => {
    e.currentTarget.style.width = '100%';
    e.currentTarget.style.marginLeft = '0';
    e.currentTarget.style.borderRadius = '16px';
    e.currentTarget.style.backgroundColor = '#1e293b';
  }}
  style={{ 
    position: 'relative',
    padding: '25px 0', 
    margin: '25px 0', 
    backgroundColor: '#1e293b', 
    borderRadius: '16px',
    borderLeft: isFavori ? '6px solid #61dafb' : '4px solid #4b5563', 
    transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
    cursor: 'pointer',
    width: '100%',
    display: 'flex',          // On utilise flexbox pour le contrôle
    justifyContent: 'center'  // On centre le contenu interne par rapport à l'écran
  }}
>
  {/* Ce container définit la zone de texte */}
  <div style={{ 
    width: '100%',
    maxWidth: '800px',   // Largeur de ton CV
    padding: '0 40px',   // Marges à l'intérieur de la case (alignement gauche)
    boxSizing: 'border-box',
    position: 'relative',
    textAlign: 'left',   // Aligne le texte à gauche à l'intérieur des 800px
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start' // Force tout le contenu (titres, listes) à gauche
  }}>
    
    <button 
      onClick={(e) => {
        e.stopPropagation();
        onToggleFavori(id);
      }}
      style={{ 
        position: 'absolute', top: '0px', right: '40px', // Aligné sur le padding de la div
        background: 'none', border: 'none', cursor: 'pointer'
      }}
    >
      <Star 
        size={24} 
        color={isFavori ? "#61dafb" : "#4b5563"} 
        fill={isFavori ? "#61dafb" : "none"} 
      />
    </button>

    <span style={{ color: '#61dafb', fontSize: '0.9em', fontWeight: 'bold' }}>{periode}</span>
    <h3 style={{ margin: '10px 0 5px 0', fontSize: '1.4rem', color: '#f8fafc' }}>{poste}</h3>
    <h4 style={{ color: '#94a3b8', margin: '0 0 15px 0' }}>{entreprise}</h4>
    
    <ul style={{ 
      paddingLeft: '20px', 
      margin: 0, 
      color: '#cbd5e1', 
      lineHeight: '1.6',
      listStylePosition: 'outside' // Garde les puces bien alignées
    }}>
      {missions.map((m, i) => <li key={i}>{m}</li>)}
    </ul>
  </div>
</div>
  );
}

export default Experience;
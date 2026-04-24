// components/ExperienceList.js
import Experience from './Experience';

const ExperienceList = () => {
  const mesExperiences = [
  {
    id: 1,
    periode: "2023 - 2024",
    poste: "Développeur Front-end",
    entreprise: "Tech Innovation",
    missions: ["Création d'interfaces React", "Optimisation des performances"],
    isFavori: true
  },
  {
    id: 2,
    periode: "2022 - 2023",
    poste: "Stage Développeur Web",
    entreprise: "Web Agency",
    missions: ["Intégration HTML/CSS", "Maintenance de sites WordPress"],
    isFavori: false
  },
  {
    id: 4,
    periode: "2023 - 2024",
    poste: "Développeur Front-end",
    entreprise: "Tech Innovation",
    missions: ["Création d'interfaces React", "Optimisation des performances"],
    isFavori: true
  },
  {
    id: 3,
    periode: "2022 - 2023",
    poste: "Stage Développeur Web",
    entreprise: "Web Agency",
    missions: ["Intégration HTML/CSS", "Maintenance de sites WordPress"],
    isFavori: false
  }
];
  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <h2 style={{ color: '#61dafb' }}>Expériences</h2>
      {mesExperiences.map(exp => <Experience key={exp.id} {...exp} />)}
    </div>
  );
};
export default ExperienceList;
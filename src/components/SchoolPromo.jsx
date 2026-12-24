import Button from '@mui/material/Button'
export default function SchoolPromo({ onAction }) {
  return <section className="promo school"><div className="school-icon">♙</div><div className="school-copy"><small>POUR LES ÉCOLES ET LES ENSEIGNANTS</small><h3>Enseignez ce cours à vos élèves</h3><p>Discutez avec un conseiller de l’utilisation de notre cours A1 et de notre portail dans votre école.</p><div className="school-links"><Button className="adviser-button" onClick={() => onAction('Adviser booking is coming soon')}>Prenez rendez-vous avec un conseiller →</Button><Button className="text-link" onClick={() => onAction('School portal registration is coming soon')}>Ou créez gratuitement votre portail scolaire →</Button></div></div></section>
}

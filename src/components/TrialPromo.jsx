import Button from '@mui/material/Button'
export default function TrialPromo({ onAction }) {
  return <section className="promo trial"><div><h3>Envie de pratiquer l’anglais<br/>avec un vrai professeur ?</h3><p>Participez à un cours en ligne en direct et mettez en<br/> pratique ce que vous venez d’apprendre.</p></div><Button className="trial-button" onClick={() => onAction('Free trial booking is coming soon')}>Réservez votre cours d’essai gratuit →</Button></section>
}

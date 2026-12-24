import { useRef, useState } from 'react'
import Button from '@mui/material/Button'

const initialQuestions = [
  "What’s your name?",
  'Where are you from?',
  'What do you do for a living?',
  'What’s your favorite hobby?',
]

export default function Slide03() {
  const [questions, setQuestions] = useState(initialQuestions)
  const [rotation, setRotation] = useState(0)
  const [spinning, setSpinning] = useState(false)
  const [selected, setSelected] = useState('')
  const [dialogOpen, setDialogOpen] = useState(false)
  const spinTimer = useRef(null)

  const spinWheel = () => {
    if (spinning || questions.length === 0) return
    const index = Math.floor(Math.random() * questions.length)
    const angle = 270 - (index * 360 / questions.length + 180 / questions.length)
    const normalizedAngle = ((angle - (rotation % 360)) % 360 + 360) % 360
    setRotation(rotation + 360 * 6 + normalizedAngle)
    setSelected(questions[index])
    setSpinning(true)
    spinTimer.current = window.setTimeout(() => {
      setSpinning(false)
      setDialogOpen(true)
    }, 4600)
  }

  const removeSelected = () => {
    setQuestions((items) => items.filter((question) => question !== selected))
    setDialogOpen(false)
    setSelected('')
  }

  return <section className="wheel-slide" aria-label="Let's Get to Know You">
    <div className="wheel-intro">
      <h2>Let’s Get to<br/>Know You!</h2>
      <Button className="spin-button" variant="contained" disableRipple disabled={spinning || questions.length === 0} onClick={spinWheel}>{spinning ? 'SPINNING…' : 'SPIN WHEEL'}</Button>
    </div>
    <div className="wheel-stage">
      <span className="wheel-pointer" aria-hidden="true" />
      <div className="question-wheel" style={{ transform: `rotate(${rotation}deg)` }}>
        {questions.map((question, index) => <span className={`wheel-label wheel-label-${index}`} key={question}>{question}</span>)}
        <button className="wheel-center" onClick={spinWheel} disabled={spinning || questions.length === 0} aria-label="Spin the question wheel">GO!</button>
      </div>
    </div>
    {dialogOpen && <div className="wheel-dialog-backdrop" role="presentation" onClick={() => setDialogOpen(false)}><section className="wheel-result-dialog" role="dialog" aria-modal="true" aria-labelledby="wheel-result-title" onClick={(event) => event.stopPropagation()}><p className="wheel-dialog-kicker">Next Challenge Selected</p><h3 id="wheel-result-title">{selected}</h3><div className="wheel-dialog-actions"><Button className="keep-question" onClick={() => setDialogOpen(false)}>✓&nbsp; Keep on wheel</Button><Button className="remove-question" onClick={removeSelected}>♧&nbsp; Remove item</Button></div></section></div>}
  </section>
}

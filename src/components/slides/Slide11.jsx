import { useState } from 'react'
import heroImage from '../../assets/image3.png'

export default function Slide11({ onAction }) {
  const [reflectionOpen, setReflectionOpen] = useState(false)
  const [reflection, setReflection] = useState('')

  const submitReflection = (event) => {
    event.preventDefault()
    if (!reflection.trim()) return
    setReflectionOpen(false)
    onAction?.('Thanks for sharing your new word!')
  }

  return <section className="wrap-slide" aria-labelledby="wrap-title">
    <img className="wrap-image" src={heroImage} alt="A group of learners sharing ideas together" />
    <div className="wrap-copy">
      <h2 id="wrap-title">What new <span>word or expression</span> did you learn today?</h2>
      <p>Reflection helps lock in new vocabulary. Share your favorite takeaway from today’s interactive session!</p>
      <button className="wrap-talk-button" type="button" onClick={() => setReflectionOpen(true)}>
        <span className="wrap-chat-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 5.5h14a1.5 1.5 0 0 1 1.5 1.5v9a1.5 1.5 0 0 1-1.5 1.5h-7l-4.5 3v-3H5A1.5 1.5 0 0 1 3.5 16V7A1.5 1.5 0 0 1 5 5.5Z"/><path d="M8 10h8M8 13h5"/></svg></span>
        Let’s talk about it!
      </button>
      <button className="wrap-next-button" type="button" onClick={() => onAction?.('Congratulations! You completed this lesson.')}>Next lesson <span aria-hidden="true">→</span></button>
    </div>

    {reflectionOpen && <div className="wrap-modal-backdrop" onClick={() => setReflectionOpen(false)}>
      <form className="wrap-reflection-modal" onSubmit={submitReflection} onClick={(event) => event.stopPropagation()}>
        <button className="wrap-modal-close" type="button" aria-label="Close" onClick={() => setReflectionOpen(false)}>×</button>
        <h3>Let’s talk about it!</h3>
        <p>What new word or expression did you learn today?</p>
        <textarea value={reflection} onChange={(event) => setReflection(event.target.value)} placeholder="Write your answer..." autoFocus />
        <button className="wrap-next-button" type="submit" disabled={!reflection.trim()}>Share answer <span aria-hidden="true">→</span></button>
      </form>
    </div>}
  </section>
}

import { useEffect, useRef, useState } from 'react'
import Button from '@mui/material/Button'
import doctorImage from '../../assets/image2.png'
import teacherImage from '../../assets/image1.png'
import SpeakerButton from '../SpeakerButton.jsx'
import { speakSequence } from '../../utils/speech.js'

const conversation = [
  { speaker: 'Doctor', text: 'What’s your job?' },
  { speaker: 'Teacher', text: 'I am a teacher.' },
  { speaker: 'Teacher', text: 'Are you a doctor?' },
  { speaker: 'Doctor', text: 'Yes, I am.' },
]

export default function Slide07() {
  const [dialogOpen, setDialogOpen] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [doctorText, setDoctorText] = useState(conversation[0].text)
  const [teacherText, setTeacherText] = useState(conversation[1].text)
  const [activeSpeaker, setActiveSpeaker] = useState('')
  const [typing, setTyping] = useState(false)
  const typingTimer = useRef(null)

  useEffect(() => () => window.clearInterval(typingTimer.current), [])

  const animateLine = (line) => {
    window.clearInterval(typingTimer.current)
    const setLine = line.speaker === 'Doctor' ? setDoctorText : setTeacherText
    setLine('')
    setTyping(true)
    let letterIndex = 0
    typingTimer.current = window.setInterval(() => {
      letterIndex += 1
      setLine(line.text.slice(0, letterIndex))
      if (letterIndex >= line.text.length) {
        window.clearInterval(typingTimer.current)
        setTyping(false)
      }
    }, 48)
  }

  const playConversation = () => {
    setPlaying(true)
    setDoctorText('')
    setTeacherText('')
    setActiveSpeaker('')
    const started = speakSequence(conversation, () => {
      setPlaying(false)
      setActiveSpeaker('')
      setTyping(false)
    }, (line) => {
      setActiveSpeaker(line.speaker.toLowerCase())
      animateLine(line)
    })
    if (!started) setPlaying(false)
  }

  const stopConversation = () => {
    window.clearInterval(typingTimer.current)
    window.speechSynthesis?.cancel()
    setPlaying(false)
    setTyping(false)
    setActiveSpeaker('')
  }

  return <section className="job-slide" aria-labelledby="job-slide-title">
    <header className="job-heading"><h2 id="job-slide-title">New Language</h2><p>Learn how to ask and answer questions about jobs.</p></header>
    <div className="job-conversation">
      <figure className="job-person doctor-person"><img src={doctorImage} alt="Doctor"/><figcaption>DOCTOR</figcaption></figure>
      <div className="job-lines">
        <article className={`job-line doctor-line ${activeSpeaker === 'doctor' ? 'is-active' : ''}`}><div><small>DOCTOR</small><p>{doctorText}<span className={`typing-caret ${activeSpeaker === 'doctor' && typing ? 'visible' : ''}`} aria-hidden="true">|</span></p></div><button className={`pronunciation-button conversation-trigger ${playing ? 'is-speaking' : ''}`} type="button" onClick={playConversation} aria-label="Play the full conversation from the Doctor"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4Z"/><path d="M16 9.5a4 4 0 0 1 0 5M18.5 7a7.5 7.5 0 0 1 0 10"/></svg></button></article>
        <article className={`job-line teacher-line ${activeSpeaker === 'teacher' ? 'is-active' : ''}`}><div><small>TEACHER</small><p>{teacherText}<span className={`typing-caret ${activeSpeaker === 'teacher' && typing ? 'visible' : ''}`} aria-hidden="true">|</span></p></div><button className={`pronunciation-button conversation-trigger ${playing ? 'is-speaking' : ''}`} type="button" onClick={playConversation} aria-label="Play the full conversation from the Teacher"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4Z"/><path d="M16 9.5a4 4 0 0 1 0 5M18.5 7a7.5 7.5 0 0 1 0 10"/></svg></button></article>
      </div>
      <figure className="job-person teacher-person"><img src={teacherImage} alt="Teacher"/><figcaption>TEACHER</figcaption></figure>
    </div>
    <Button className="show-dialog-button" variant="outlined" onClick={() => setDialogOpen(true)}>▤&nbsp; SHOW DIALOG</Button>
    {dialogOpen && <div className="dialog-backdrop" role="presentation" onClick={() => setDialogOpen(false)}><section className="conversation-dialog" role="dialog" aria-modal="true" aria-labelledby="conversation-title" onClick={(event) => event.stopPropagation()}>
      <header><div><h3 id="conversation-title">CONVERSATION</h3><p>Read the full dialogue together.</p></div><button className="close-dialog" onClick={() => { stopConversation(); setDialogOpen(false) }} aria-label="Close conversation">×</button></header>
      <div className="full-dialogue">{conversation.map((line, index) => <article className={`dialogue-line ${line.speaker.toLowerCase()}`} key={`${line.speaker}-${index}`}><small>{line.speaker.toUpperCase()}</small><p>{line.text}</p><SpeakerButton text={line.text} className="dialogue-speaker"/></article>)}</div>
      <Button className="play-conversation-button" disabled={playing} onClick={playConversation}>{playing ? 'PLAYING CONVERSATION…' : '▶ PLAY CONVERSATION'}</Button>
    </section></div>}
  </section>
}

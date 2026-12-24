import { useState } from 'react'
import { speakText } from '../utils/speech.js'

export default function SpeakerButton({ text, className = '' }) {
  const [speaking, setSpeaking] = useState(false)
  return <button className={`pronunciation-button ${speaking ? 'is-speaking' : ''} ${className}`} type="button" onClick={() => speakText(text, { onStart: () => setSpeaking(true), onEnd: () => setSpeaking(false) })} aria-label={`Listen to ${text}`} title={`Listen to “${text}”`}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4Z"/><path d="M16 9.5a4 4 0 0 1 0 5M18.5 7a7.5 7.5 0 0 1 0 10"/></svg></button>
}

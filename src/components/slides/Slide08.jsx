import { useRef, useState } from 'react'
import { speakText } from '../../utils/speech.js'
import doctor from '../../assets/professions/doctor.jpg'
import nurse from '../../assets/professions/nurse.jpg'
import dentist from '../../assets/professions/dentist.jpg'
import pharmacist from '../../assets/professions/pharmacist.jpg'
import electrician from '../../assets/professions/electrician.jpg'
import plumber from '../../assets/professions/plumber.jpg'
import carpenter from '../../assets/professions/carpenter.jpg'
import firefighter from '../../assets/professions/firefighter.jpg'
import cook from '../../assets/professions/cook.jpg'
import barber from '../../assets/professions/barber.jpg'
import hairdresser from '../../assets/professions/hairdresser.jpg'
import tutor from '../../assets/image1.png'

const professions = [
  { name: 'Doctor', image: doctor, sentence: 'I’m a doctor. I work in a hospital. I help patients.' },
  { name: 'Nurse', image: nurse, sentence: 'I’m a nurse. I care for patients. I work in a hospital.' },
  { name: 'Dentist', image: dentist, sentence: 'I’m a dentist. I work in a clinic. I treat decayed teeth.' },
  { name: 'Pharmacist', image: pharmacist, sentence: 'I’m a pharmacist. I prepare medicine and help people.' },
  { name: 'Tutor', image: tutor, sentence: 'I’m a tutor. I help students learn English.' },
  { name: 'Electrician', image: electrician, sentence: 'I’m an electrician. I install and repair electrical systems.' },
  { name: 'Plumber', image: plumber, sentence: 'I’m a plumber. I repair pipes and water systems.' },
  { name: 'Carpenter', image: carpenter, sentence: 'I’m a carpenter. I build and repair things made of wood.' },
  { name: 'Firefighter', image: firefighter, sentence: 'I’m a firefighter. I help people and put out fires.' },
  { name: 'Cook', image: cook, sentence: 'I’m a cook. I prepare food in a restaurant.' },
  { name: 'Barber', image: barber, sentence: 'I’m a barber. I cut and style hair.' },
  { name: 'Hairdresser', image: hairdresser, sentence: 'I’m a hairdresser. I cut, color, and style hair.' },
]

export default function Slide08() {
  const [selected, setSelected] = useState(null)
  const [activeWord, setActiveWord] = useState(-1)
  const [spokenWords, setSpokenWords] = useState([])
  const [speaking, setSpeaking] = useState(false)
  const fallbackTimer = useRef(null)
  const preciseBoundarySeen = useRef(false)

  const playProfession = (profession) => {
    window.clearInterval(fallbackTimer.current)
    preciseBoundarySeen.current = false
    setSelected(profession)
    setActiveWord(0)
    setSpokenWords([])
    const wordCount = profession.sentence.split(/\s+/).length
    const fallbackStep = Math.max(270, Math.min(520, 3200 / wordCount))

    const started = speakText(profession.sentence, {
      onStart: () => {
        setSpeaking(true)
        let nextWord = 1
        fallbackTimer.current = window.setInterval(() => {
          if (preciseBoundarySeen.current) return
          const wordIndex = Math.min(nextWord, wordCount - 1)
          setActiveWord(wordIndex)
          setSpokenWords(Array.from({ length: wordIndex }, (_, index) => index))
          nextWord += 1
          if (nextWord >= wordCount) window.clearInterval(fallbackTimer.current)
        }, fallbackStep)
      },
      onBoundary: (event) => {
        const spokenText = profession.sentence.slice(0, event.charIndex).trim()
        const wordIndex = Math.min(wordCount - 1, spokenText ? spokenText.split(/\s+/).length : 0)
        if (wordIndex > 0) {
          preciseBoundarySeen.current = true
          window.clearInterval(fallbackTimer.current)
        }
        setActiveWord(wordIndex)
        setSpokenWords(Array.from({ length: wordIndex }, (_, index) => index))
      },
      onEnd: () => {
        window.clearInterval(fallbackTimer.current)
        setSpeaking(false)
      },
    })
    if (!started) setSpeaking(false)
  }

  return <section className="vocabulary-slide" aria-labelledby="vocabulary-title">
    <header className="vocabulary-heading"><h2 id="vocabulary-title">New Vocabulary</h2><p>Explore common professions and practice their pronunciation.</p></header>
    <div className="profession-grid">{professions.map((profession) => <button className={`profession-card ${selected?.name === profession.name && speaking ? 'is-playing' : ''}`} key={profession.name} type="button" onClick={() => playProfession(profession)} aria-label={`Hear a sentence about a ${profession.name}`}>
      <img src={profession.image} alt="" loading="lazy"/>
      <span className="profession-speaker-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4Z"/><path d="M16 9.5a4 4 0 0 1 0 5M18.5 7a7.5 7.5 0 0 1 0 10"/></svg></span>
      <span className="profession-label">{profession.name}</span>
    </button>)}</div>
    {selected && <div className="vocabulary-practice" aria-live="polite"><span className="practice-profession">{selected.name}</span><p>{selected.sentence.split(/\s+/).map((word, index) => <span className={`practice-word ${spokenWords.includes(index) ? 'spoken' : ''} ${activeWord === index ? 'active' : ''}`} key={`${word}-${index}`}>{word} </span>)}</p></div>}
  </section>
}

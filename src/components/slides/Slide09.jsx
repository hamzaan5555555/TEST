import { useEffect, useRef, useState } from 'react'
import { speakText } from '../../utils/speech.js'
import artistImage from '../../assets/image1.png'
import farmerImage from '../../assets/professions/carpenter.jpg'
import teacherImage from '../../assets/image2.png'
import pilotImage from '../../assets/professions/electrician.jpg'
import vetImage from '../../assets/professions/doctor.jpg'
import doctorImage from '../../assets/professions/nurse.jpg'
import chefImage from '../../assets/professions/cook.jpg'
import writerImage from '../../assets/professions/pharmacist.jpg'
import actorImage from '../../assets/professions/barber.jpg'
import singerImage from '../../assets/professions/firefighter.jpg'

const choices = [
  { word: 'artist', image: artistImage },
  { word: 'farmer', image: farmerImage },
  { word: 'teacher', image: teacherImage },
  { word: 'pilot', image: pilotImage },
  { word: 'vet', image: vetImage },
  { word: 'doctor', image: doctorImage },
  { word: 'chef', image: chefImage },
  { word: 'writer', image: writerImage },
  { word: 'actor', image: actorImage },
  { word: 'singer', image: singerImage },
]

const questions = [
  { prompt: 'a person who teaches students.', answer: 'teacher' },
  { prompt: 'a person who takes care of sick animals.', answer: 'vet' },
  { prompt: 'a person who flies an airplane.', answer: 'pilot' },
  { prompt: 'a person who makes pictures or paintings.', answer: 'artist' },
  { prompt: 'a person who writes books or stories.', answer: 'writer' },
  { prompt: 'a person who sings songs.', answer: 'singer' },
  { prompt: 'a person who cooks meals in a restaurant.', answer: 'chef' },
  { prompt: 'a person who treats sick people.', answer: 'doctor' },
  { prompt: 'a person who acts in films or plays.', answer: 'actor' },
  { prompt: 'a person who grows food on a farm.', answer: 'farmer' },
]

function shuffled(items) {
  const result = [...items]
  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[result[i], result[j]] = [result[j], result[i]]
  }
  return result
}

export default function Slide09() {
  const [questionIndex, setQuestionIndex] = useState(0)
  const [feedback, setFeedback] = useState('')
  const [wrongChoice, setWrongChoice] = useState('')
  const [options, setOptions] = useState(() => shuffled(choices))
  const advanceTimer = useRef(null)
  const question = questions[questionIndex % questions.length]

  useEffect(() => () => window.clearTimeout(advanceTimer.current), [])

  const selectAnswer = (word) => {
    if (feedback === 'correct') return
    if (word !== question.answer) {
      setWrongChoice(word)
      setFeedback('incorrect')
      speakText('Try again!')
      window.setTimeout(() => {
        setFeedback((current) => current === 'incorrect' ? '' : current)
        setWrongChoice('')
      }, 850)
      return
    }

    setFeedback('correct')
    speakText('Correct!')
    advanceTimer.current = window.setTimeout(() => {
      setQuestionIndex((current) => current + 1)
      setOptions(shuffled(choices))
      setFeedback('')
      setWrongChoice('')
    }, 900)
  }

  return <section className="practice-slide" aria-labelledby="practice-title">
    <header className="practice-heading">
      <h2 id="practice-title" className="font-extrabol">Let’s practice!</h2>
      <p>Read and choose the correct word.</p>
    </header>
    <div className="practice-question" aria-live="polite">{question.prompt}</div>
    <div className="matching-grid">
      {options.map((choice) => {
        const isCorrect = feedback === 'correct' && choice.word === question.answer
        const isWrong = feedback === 'incorrect' && choice.word === wrongChoice
        return <button
          className={`matching-card${isCorrect ? ' is-correct' : ''}${isWrong ? ' is-wrong' : ''}`}
          type="button"
          key={choice.word}
          onClick={() => selectAnswer(choice.word)}
          aria-label={`Choose ${choice.word}`}
        >
          <img src={choice.image} alt="" />
          <span>{choice.word}</span>
        </button>
      })}
    </div>
    <p className={`practice-feedback ${feedback}`} aria-live="polite">
      {feedback === 'correct' ? 'Correct!' : feedback === 'incorrect' ? 'Try again!' : `Question ${questionIndex + 1}`}
    </p>
  </section>
}

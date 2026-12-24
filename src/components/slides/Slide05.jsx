import { useState } from 'react'
import Button from '@mui/material/Button'

const videoUrl = 'https://www.youtube.com/watch?v=sp3xU5WvRjA'
const answers = [
  'A very formal introduction',
  'An informal introduction between friends',
  'A business meeting introduction',
  'A public announcement',
]

export default function Slide05() {
  const [stage, setStage] = useState('poster')
  const [answer, setAnswer] = useState(null)

  const playVideo = () => {
    setAnswer(null)
    setStage('question')
  }

  const submitAnswer = () => {
    if (answer === null) return
    setStage(answer === 1 ? 'correct' : 'incorrect')
  }

  const rewatch = () => {
    setAnswer(null)
    setStage('poster')
  }

  return <section className={`video-slide video-stage-${stage}`} aria-label="Formal and informal greetings video lesson">
    <div className="lesson-video" aria-label="Formal and informal greetings lesson video">
      <div className="video-scene">
        <div className="video-paper"><h2>FORMAL AND INFORMAL</h2><h3>GREETINGS.</h3></div>
        {stage === 'poster' && <a className="video-play-overlay" href={videoUrl} target="_blank" rel="noreferrer" onClick={playVideo} aria-label="Watch the greetings lesson on YouTube"><span className="video-play-icon">▶</span><span>Watch Video</span></a>}
      </div>
      {stage === 'question' && <div className="video-modal-backdrop"><section className="video-question-modal" aria-labelledby="video-question-title"><header id="video-question-title">What type of introduction is this?</header><div className="video-answer-list">{answers.map((item, index) => <button key={item} className={`video-answer ${answer === index ? 'selected' : ''}`} onClick={() => setAnswer(index)}><span>{item}</span><i /></button>)}</div><footer><Button className="rewatch-button" component="a" href={videoUrl} target="_blank" rel="noreferrer">Rewatch</Button><Button className="skip-button" onClick={() => setStage('incorrect')}>Skip</Button><Button className="submit-answer-button" disabled={answer === null} onClick={submitAnswer}>Submit Answer <span>→</span></Button></footer></section></div>}
      {(stage === 'correct' || stage === 'incorrect') && <div className="video-modal-backdrop"><section className="video-result-modal" aria-live="polite"><span className={`result-mark ${stage}`}>{stage === 'correct' ? '✓' : '!'}</span><h3>{stage === 'correct' ? 'Great job!' : 'Keep Going!'}</h3><p>The answer was: <b>An informal introduction between friends.</b></p><Button className="continue-video-button" onClick={rewatch}>Continue Lesson</Button></section></div>}
    </div>
  </section>
}

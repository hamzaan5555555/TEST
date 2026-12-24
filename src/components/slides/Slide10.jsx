import { useState } from 'react'

export default function Slide10() {
  const [draft, setDraft] = useState('')
  const [answer, setAnswer] = useState('')
  const [comment, setComment] = useState('')
  const [comments, setComments] = useState([])

  const submitAnswer = (event) => {
    event.preventDefault()
    const text = draft.trim()
    if (!text) return
    setAnswer(text)
    setDraft('')
    setComments([])
  }

  const submitComment = (event) => {
    event.preventDefault()
    const text = comment.trim()
    if (!text) return
    setComments((current) => [...current, text])
    setComment('')
  }

  return <section className="homework-slide" aria-labelledby="homework-title">
    <h2 id="homework-title" className="font-extrabold text-2xl">Introduce Yourself</h2>
    <div className="homework-layout">
      <aside className="homework-guide">
        <p>Write three sentences to introduce yourself. Give your name, say where you are from, and say what you do.</p>
        <p>Use this introduction writing guide:</p>
        <div className="guide-divider" />
        <p><b>Name:</b> My name is...</p>
        <p><b>Country:</b> I am from...</p>
        <p><b>What you do:</b> I am a student. / I work as a...</p>
      </aside>

      <form className="homework-compose" onSubmit={submitAnswer}>
        <div className="homework-user"><span className="homework-avatar">♙</span><div><b>You</b><small>STUDENT</small></div></div>
        <textarea value={draft} onChange={(event) => setDraft(event.target.value)} placeholder="Write your introduction here..." aria-label="Write your introduction" />
        <button className="homework-submit" type="submit" disabled={!draft.trim()}>Submit Answer</button>
      </form>
    </div>

    {answer && <article className="homework-post" aria-live="polite">
      <div className="homework-user"><span className="homework-avatar">♙</span><div><b>You</b><small>{new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</small></div></div>
      <p className="homework-post-text">{answer}</p>
      <div className="homework-post-rule" />
      <div className="homework-reactions">♡ <span>0</span></div>
      {comments.map((item, index) => <p className="homework-comment" key={`${item}-${index}`}>{item}</p>)}
      <form className="homework-comment-form" onSubmit={submitComment}>
        <input value={comment} onChange={(event) => setComment(event.target.value)} placeholder="Add a comment..." aria-label="Add a comment" />
        <button type="submit" aria-label="Send comment">➤</button>
      </form>
    </article>}
  </section>
}

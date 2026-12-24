import { useState } from 'react'
import Button from '@mui/material/Button'

function Chevron({ expanded }) {
  return <svg className="summary-chevron" viewBox="0 0 16 16" aria-hidden="true"><path d={expanded ? 'm4 10 4-4 4 4' : 'm4 6 4 4 4-4'} /></svg>
}

export default function LessonSummary() {
  const [open, setOpen] = useState(true)

  return <section className="summary">
    <div className="summary-head">
      <h3>Lesson summary</h3>
      <Button className="summary-toggle" aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? 'Show less' : 'Show more'} <Chevron expanded={open} />
      </Button>
    </div>
    {open && <div className="summary-body">
      <p>Learn how to greet people, introduce yourself, and ask about jobs in this free A1 English lesson for adult beginners. Use the interactive slides to listen to useful expressions, practise new vocabulary, and speak with confidence.</p>
      <h4>What you will learn</h4>
      <ul><li>Say hello using formal and informal greetings.</li><li>Introduce yourself and another person.</li><li>Ask and answer questions about your name, country, and job.</li></ul>
      <h4>Formal and informal English greetings</h4>
      <p>Choose a greeting that fits the person and the situation. Good morning, Good afternoon, and Good evening are polite greetings. Hi and Hey are more casual. Hello works in many situations.</p>
      <ul><li><b>Good morning:</b> greet someone in the morning.</li><li><b>Good afternoon:</b> greet someone in the afternoon.</li><li><b>Good evening:</b> greet someone in the evening.</li><li><b>Hi / Hey:</b> greet a friend or someone you know.</li><li><b>How is it going?:</b> ask how someone is in an informal conversation.</li></ul>
      <p>When you meet someone for the first time, say <b>Nice to meet you.</b> A simple reply is <b>Nice to meet you, too.</b> This friendly phrase makes a good example to help you practise pronunciation.</p>
      <h4>How to introduce yourself in English</h4>
      <p>Start with a greeting, then give your name. You can also say where you are from and what you do.</p>
      <ul><li>My name is Sara.</li><li>I am from Morocco.</li><li>I am a teacher.</li></ul>
      <p>To introduce another person, say <b>This is my friend, Tom.</b></p>
      <h4>A short introduction conversation</h4>
      <div className="summary-example"><p><b>Sara:</b> Hello! My name is Sara. What is your name?</p><p><b>Tom:</b> Hi, Sara. I am Tom. Nice to meet you.</p><p><b>Sara:</b> Nice to meet you, too. Where are you from?</p><p><b>Tom:</b> I am from Canada. What about you?</p><p><b>Sara:</b> I am from Morocco.</p></div>
      <h4>Asking and answering questions about jobs</h4>
      <p>Ask <b>What is your job?</b> or <b>What do you do?</b> Answer with <b>I am a teacher</b> or <b>I work as a teacher.</b></p>
      <div className="summary-example"><p><b>A:</b> What is your job?</p><p><b>B:</b> I am a teacher. Are you a doctor?</p><p><b>A:</b> Yes, I am.</p></div>
      <h4>Practice with the interactive lesson</h4>
      <ol><li>Introduce yourself and try the getting-to-know-you warm-up.</li><li>Watch the greetings video and answer its questions.</li><li>Listen to the formal and informal greetings and repeat them aloud.</li><li>Practise the job conversation and vocabulary.</li><li>Complete the job matching activity.</li></ol>
      <h4>Homework: write your introduction</h4>
      <p>Write three sentences about your name, country, and job. Use this guide:</p>
      <ul><li>My name is …</li><li>I am from …</li><li>I work as a …</li></ul>
      <p>Read your introduction aloud. At the end of the lesson, share one new word or expression you learned.</p>
      <h4>Using this lesson in class</h4>
      <p>Begin with a short teacher introduction, then invite learners to introduce themselves. Let them listen before repeating the greetings. For speaking practice, ask learners to work in pairs, exchange names and countries, and ask about jobs. Finish with the three-sentence introduction and a short review.</p>
      <p className="summary-resource">Explore more lessons in our free A1 English teaching materials.</p>
    </div>}
  </section>
}

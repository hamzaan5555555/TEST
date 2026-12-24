const objectives = [
  { number: '01', label: 'GREETINGS', text: 'Say hello in formal and informal ways.' },
  { number: '02', label: 'INTRODUCTIONS', text: 'Introduce yourself and others.' },
  { number: '03', label: 'PERSONAL DETAILS', text: 'Ask and answer questions about your name, where you’re from, and what you do.' },
]

export default function Slide04() {
  return <section className="objective-slide" aria-labelledby="objectives-title">
    <header className="objective-heading">
      <h2 id="objectives-title">Learning Objectives</h2>
      <p>By the end of the lesson, you will be able to:</p>
    </header>
    <div className="objective-list">
      {objectives.map((objective) => <article className="objective-card" key={objective.number}>
        <span className={`objective-number objective-number-${objective.number}`}>{objective.number}</span>
        <div className="objective-copy"><small>{objective.label}</small><p>{objective.text}</p></div>
      </article>)}
    </div>
  </section>
}

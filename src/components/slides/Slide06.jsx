import SpeakerButton from '../SpeakerButton.jsx'

const greetingGroups = [
  { title: 'Formal Greetings', className: 'formal', phrases: ['Good morning', 'Good afternoon', 'Good evening', 'How do you do?'] },
  { title: 'Informal Greetings', className: 'informal', phrases: ['Hi!', 'Hey!', 'What’s up?', 'How’s it going?'] },
]

export default function Slide06() {
  return <section className="greeting-slide" aria-labelledby="greeting-slide-title">
    <header className="greeting-heading"><h2 id="greeting-slide-title">Greeting forms</h2><p>Formal / Informal Greetings</p></header>
    <div className="greeting-groups">{greetingGroups.map((group) => <article className={`greeting-group ${group.className}`} key={group.title}>
      <h3>{group.title}</h3>
      <ul>{group.phrases.map((phrase) => <li key={phrase}><span>{phrase}</span><SpeakerButton text={phrase}/></li>)}</ul>
    </article>)}</div>
  </section>
}

export default function TextSlide({slide,index}){
 const emojis=['','','','🎯','☀️','🤝','💼','📚','🧩','✍️','🎉']
 return <section className={`hero ${slide.kind}`} aria-live="polite"><div className="hero-title"><span className="lesson-tag">{slide.kicker}</span><h2>{slide.heading}</h2></div><div className="slide-card"><span className="slide-emoji">{emojis[index]}</span><p>{slide.text}</p>{index===4&&<div className="example-list"><div><b>Good morning!</b><span>Use it in the morning.</span></div><div><b>Good afternoon!</b><span>Use it after 12 pm.</span></div><div><b>Hi! How are you?</b><span>Friendly and informal.</span></div></div>}</div></section>
}

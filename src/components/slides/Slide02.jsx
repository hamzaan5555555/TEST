import tutorImage from '../../assets/image1.png'
import previewImage from '../../assets/image2.png'
function AudioMark(){return <span className="person-audio" aria-label="Audio available"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 11V9m4 5V6m4 8V5m4 6V8"/></svg></span>}
export default function Slide02(){
 return <section className="hero intro" aria-live="polite"><div className="introduction-slide"><h2>Introducing yourself</h2><p className="introduction-prompt">Hello! Can you introduce yourself?</p><div className="introduction-people"><article className="person-card tutor-card"><img src={tutorImage} alt="Your English tutor"/><AudioMark/><span className="person-label">Tutor</span></article><article className="person-card preview-card"><img src={previewImage} alt="Your video preview"/><span className="person-label">Your Preview</span></article></div></div></section>
}

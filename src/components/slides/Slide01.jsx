import Button from '@mui/material/Button'
import heroImage from '../../assets/Hero.png'
const startSx={height:52,px:3.8,borderRadius:'13px',backgroundColor:'#0758dd',border:'1px solid #1268f3',color:'#fff',fontSize:16,fontWeight:800,'&:hover':{backgroundColor:'#1268f3'}}
const videoSx={height:52,px:2.1,borderRadius:'13px',backgroundColor:'#1c293e',border:'1px solid #46536a',color:'#f2f4fa',fontSize:16,fontWeight:800,'&:hover':{backgroundColor:'#27364e',borderColor:'#596984'}}
export default function Slide01({slide,onNavigate,onAction}){
 return <section className={`hero ${slide.kind}`} aria-live="polite"><div className="hero-title"><span className="lesson-tag">{slide.kicker}</span><h2>{slide.heading}</h2></div><img className="hero-image" src={heroImage} alt="A diverse group meeting and talking together"/><p className="hero-copy">{slide.text}</p><div className="hero-buttons"><Button variant="contained" disableRipple sx={startSx} onClick={()=>onNavigate(1)}>Start Session <span style={{marginLeft:18}}>→</span></Button><Button variant="contained" disableRipple sx={videoSx} onClick={()=>onAction('Video lesson is ready to watch')}><svg className="youtube-icon" viewBox="0 0 24 18" aria-hidden="true"><rect x="1" y="1" width="22" height="16" rx="4" fill="#ff3038"/><path d="M10 5.2 16 9l-6 3.8z" fill="#fff"/></svg> Watch on YouTube</Button></div></section>
}

import Slide01 from './slides/Slide01.jsx'
import Slide02 from './slides/Slide02.jsx'
import Slide03 from './slides/Slide03.jsx'
import Slide04 from './slides/Slide04.jsx'
import Slide05 from './slides/Slide05.jsx'
import Slide06 from './slides/Slide06.jsx'
import Slide07 from './slides/Slide07.jsx'
import Slide08 from './slides/Slide08.jsx'
import Slide09 from './slides/Slide09.jsx'
import Slide10 from './slides/Slide10.jsx'
import Slide11 from './slides/Slide11.jsx'

const slideComponents=[Slide01,Slide02,Slide03,Slide04,Slide05,Slide06,Slide07,Slide08,Slide09,Slide10,Slide11]
export default function SlideView({slide,current,onNavigate,onAction}){
 const ActiveSlide=slideComponents[current] ?? Slide01
 return <ActiveSlide slide={slide} current={current} onNavigate={onNavigate} onAction={onAction}/>
}

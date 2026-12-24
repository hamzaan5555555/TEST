import { useEffect, useRef } from 'react'
import SlideView from './SlideView.jsx'
import TrialPromo from './TrialPromo.jsx'
import SchoolPromo from './SchoolPromo.jsx'
import LessonSummary from './LessonSummary.jsx'

export default function LessonLayout({ slide, current, onNavigate, onAction }) {
  const areaRef = useRef(null)
  useEffect(() => { if (areaRef.current) areaRef.current.scrollTop = 0 }, [current])

  const layoutClasses = [
    'lesson-content',
    current === 4 ? 'video-lesson-content' : '',
    current === 7 ? 'vocabulary-lesson-content' : '',
  ].filter(Boolean).join(' ')

  return <main className="lesson-area" ref={areaRef}><div className={layoutClasses}>
    <SlideView slide={slide} current={current} onNavigate={onNavigate} onAction={onAction} />
    {current === 0 && <><TrialPromo onAction={onAction}/><SchoolPromo onAction={onAction}/><LessonSummary/></>}
  </div></main>
}

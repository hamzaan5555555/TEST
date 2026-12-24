import Button from '@mui/material/Button'

export default function Sidebar({ slides, current, onNavigate, onAction, collapsed, onToggle }) {
  return <aside className={`sidebar ${collapsed ? 'is-collapsed' : ''}`}>
    <div className="side-heading">
      <Button className="sidebar-toggle" aria-label={collapsed ? 'Expand slide navigation' : 'Collapse slide navigation'} onClick={onToggle}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h11M4 12h7M4 18h11"/><path d={collapsed ? 'm16 9 3 3-3 3' : 'm16 9 3 3-3 3M21 5 16 19'} /></svg>
      </Button>
      {!collapsed && <div><small>LEVEL A1 ADULTS V003</small><b>Slide Navigation</b></div>}
    </div>
    <nav aria-label="Slide Navigation">{slides.map((item, index) => <Button key={item.title} title={collapsed ? item.title : undefined} className={`slide-nav ${current === index ? 'active' : ''}`} onClick={() => onNavigate(index)}><span className="slide-num">{String(index + 1).padStart(2, '0')}</span><span className="slide-label"><small>SLIDE {index + 1}</small><b>{item.title}</b></span></Button>)}</nav>
    {!collapsed && <div className="sidebar-actions">
      <Button className="sidebar-trial-button" onClick={() => onAction?.('Free trial booking is coming soon')}>Réservez votre cours d’essai gratuit</Button>
      <Button className="sidebar-adviser-button" onClick={() => onAction?.('A counselor will contact you soon')}>Prenez rendez-vous avec un conseiller</Button>
    </div>}
  </aside>
}

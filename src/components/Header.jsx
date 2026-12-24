import Button from '@mui/material/Button'

const previousSx = {
  height: 41, width: 124, minWidth: 124, px: 0, border: '1px solid #344057', borderRadius: '15px',
  backgroundColor: '#1c293e', color: '#e6eafa', fontSize: 12, fontWeight: 800, gap: '9px',
  '&:hover': { backgroundColor: '#26354c', borderColor: '#45546e' },
  '&.Mui-disabled': { backgroundColor: '#1c293e', border: '1px solid #344057', color: '#e6eafa', opacity: 1 },
}
const nextSx = {
  ...previousSx, width: 128, minWidth: 128, px: 0, border: '1px solid #5948ed',
  backgroundColor: '#5948ed', color: '#fff',
  '&:hover': { backgroundColor: '#6a5af8', borderColor: '#6a5af8' },
  '&.Mui-disabled': { backgroundColor: '#5948ed', border: '1px solid #5948ed', color: '#fff', opacity: 1 },
}

export default function Header({ current, total, onNavigate, onAction }) {
  return <header className="topbar">
    <a className="brand" href="#home"><span className="brand-mark" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="m3 7 9-4 9 4-9 4-9-4Z"/><path d="m3 12 9 4 9-4M3 16l9 5 9-5"/></svg></span> Boston English Center</a>
    <div className="top-controls">
      <Button variant="contained" disableRipple className="nav-button" sx={previousSx} onClick={() => onNavigate(current - 1)} disabled={current === 0}><svg className="header-chevron" viewBox="0 0 20 20" aria-hidden="true"><path d="m12 4-6 6 6 6"/></svg><span>PREVIOUS</span></Button>
      <span className="counter">{String(current + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}</span>
      <Button variant="contained" disableRipple className="nav-button next" sx={nextSx} onClick={() => onNavigate(current + 1)} disabled={current === total - 1}>NEXT SLIDE <svg className="header-chevron" viewBox="0 0 20 20" aria-hidden="true"><path d="m8 4 6 6-6 6"/></svg></Button>
    </div>
    <div className="top-actions">
      <Button variant="contained" disableRipple className="school-button" sx={{ height: 44, width: 165, minWidth: 165, px: 0, borderRadius: '15px', backgroundColor: '#ed510d', color: '#fff', fontSize: 14, fontWeight: 800, '&:hover': { backgroundColor: '#d9470a' } }} onClick={() => onAction('School sign-up is coming soon')}>Créez votre école</Button>
      <Button variant="outlined" disableRipple className="more" aria-label="More options" sx={{ height: 41, width: 41, minWidth: 41, p: 0, border: '1px solid #344057', borderRadius: '13px', color: '#e6eafa', '&:hover': { borderColor: '#66758f', backgroundColor: '#1c293e' } }} onClick={() => onAction('Boston English Center · Free English lessons')}><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/></svg></Button>
    </div>
  </header>
}

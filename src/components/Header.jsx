import '../styles/Header.css';

function LogoFrame() {
  return (
    <svg className='logo-frame' viewBox='0 0 120 120' aria-hidden='true'>
      <defs>
        <linearGradient id='logo-frame-gradient' x1='0' y1='0' x2='1' y2='1'>
          <stop offset='0%' stopColor='#ff5a1f' />
          <stop offset='50%' stopColor='#8b5cf6' />
          <stop offset='100%' stopColor='#243cff' />
        </linearGradient>
      </defs>

      <rect
        className='logo-frame-rect'
        x='16'
        y='16'
        width='88'
        height='88'
        pathLength='400'
      />

      <text
        className='logo-frame-letter'
        x='60'
        y='65'
        textAnchor='middle'
        dominantBaseline='middle'
      >
        C
      </text>
    </svg>
  );
}

function Header() {
  return (
    <header className='site-header'>
      <h1 className='site-logo'>
        <LogoFrame />
        Cissus
      </h1>

      <nav className='site-nav' aria-label='Main navigation'>
        <a className='site-nav-link' href='#announcements'>
          Announcements
        </a>
        <a className='site-nav-link' href='#gallery'>
          Gallery
        </a>
      </nav>
    </header>
  );
}

export default Header;

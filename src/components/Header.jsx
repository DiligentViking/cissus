import '../styles/Header.css';

function Header() {
  return (
    <header className='site-header'>
      <h1 className='site-logo'>Cissus</h1>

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

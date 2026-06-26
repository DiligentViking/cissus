import Header from './Header.jsx';
import Hero from './Hero.jsx';
import Announcements from './Announcements.jsx';
import Gallery from './Gallery.jsx';
import '../styles/App.css';

function App() {
  return (
    <div className='app'>
      <Header />
      <Hero />
      <Announcements />
      <Gallery />
    </div>
  );
}

export default App;

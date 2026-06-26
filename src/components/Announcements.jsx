import '../styles/Announcements.css';
import data from '../data/announcements.json';

function Announcements() {
  return (
    <section>
      <h2>Announcements</h2>
      <div className='announcements'>
        {data.map((ann) => (
          <div className='ann' key={ann.id}>
            <h3 className='ann-title'>{ann.title}</h3>
            <time className='ann-date' dateTime={ann.date}>
              {ann.date}
            </time>
            <p className='ann-text'>{ann.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Announcements;

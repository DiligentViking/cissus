import '../styles/Announcements.css';
import data from '../data/announcements.json';

function Announcements() {
  return (
    <section className='announcements-section' id='announcements'>
      <h2 className='section-heading'>Announcements</h2>
      <div className='announcements'>
        {data.map((ann) => (
          <article className='ann' key={ann.id}>
            <h3 className='ann-title'>{ann.title}</h3>
            <time className='ann-date' dateTime={ann.date}>
              {ann.date}
            </time>
            <p className='ann-text'>{ann.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Announcements;

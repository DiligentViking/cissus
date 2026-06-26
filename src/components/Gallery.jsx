import '../styles/Gallery.css';
import data from '../data/gallery.json';

function Gallery() {
  return (
    <section className='gallery'>
      {data.map((img) => (
        <div className='gallery-item'>
          <img className='gallery-image' src={img.src} alt={img.alt} />
        </div>
      ))}
    </section>
  );
}

export default Gallery;

import '../styles/Gallery.css';
import data from '../data/gallery.json';
import { useState } from 'react';

function Gallery() {
  const [imageModalId, setImageModalId] = useState(null);

  function handleImageClick(imageId) {
    setImageModalId(imageId);
  }

  function handleModalClick() {
    setImageModalId(null);
  }

  return (
    <section className='gallery'>
      {(() => {
        if (imageModalId === null) return;
        const imgData = data.find((v) => v.id === imageModalId);
        return (
          <dialog
            className='image-modal'
            open={imageModalId}
            onClick={handleModalClick}
          >
            <figure className='modal-figure'>
              <img
                className='modal-image'
                src={imgData.src}
                alt={imgData.alt}
              />
              <figcaption>{imgData.description}</figcaption>
            </figure>
          </dialog>
        );
      })()}

      {data.map((imgData) => (
        <div
          className='gallery-item'
          onClick={() => handleImageClick(imgData.id)}
          key={imgData.id}
        >
          <img className='gallery-image' src={imgData.src} alt={imgData.alt} />
        </div>
      ))}
    </section>
  );
}

export default Gallery;

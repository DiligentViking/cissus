import '../styles/Gallery.css';
import data from '../data/gallery.json';
import { useState } from 'react';

function Gallery() {
  const [selectedImageId, setSelectedImageId] = useState(null);

  const selectedImage = data.find((image) => image.id === selectedImageId);

  function openModal(imageId) {
    setSelectedImageId(imageId);
  }

  function closeModal() {
    setSelectedImageId(null);
  }

  return (
    <section className='gallery'>
      {selectedImage && (
        <dialog className='image-modal' open onClick={closeModal}>
          <figure className='modal-figure'>
            <img
              className='modal-image'
              src={selectedImage.src}
              alt={selectedImage.alt}
            />
            <figcaption>{selectedImage.description}</figcaption>
          </figure>
        </dialog>
      )}

      {data.map((image) => (
        <button
          className='gallery-item'
          type='button'
          onClick={() => openModal(image.id)}
          key={image.id}
        >
          <img className='gallery-image' src={image.src} alt={image.alt} />
        </button>
      ))}
    </section>
  );
}

export default Gallery;

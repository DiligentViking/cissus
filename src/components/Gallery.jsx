import '../styles/Gallery.css';
import data from '../data/gallery.json';
import { useEffect, useRef, useState } from 'react';

function Gallery() {
  const [selectedImageId, setSelectedImageId] = useState(null);
  const dialogRef = useRef(null);

  const selectedImage = data.find((image) => image.id === selectedImageId);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    if (selectedImage && !dialog.open) {
      dialog.showModal();
    }

    if (!selectedImage && dialog.open) {
      dialog.close();
    }
  }, [selectedImage]);

  function openModal(imageId) {
    setSelectedImageId(imageId);
  }

  function closeModal() {
    setSelectedImageId(null);
  }

  return (
    <section className='gallery-section' id='gallery'>
      <h2 className='section-heading'>Gallery</h2>
      <dialog ref={dialogRef} className='image-modal' onClick={closeModal}>
        {selectedImage && (
          <figure className='modal-figure' onClick={(e) => e.stopPropagation()}>
            <button className='modal-close' type='button' onClick={closeModal}>
              Close
            </button>

            <img
              className='modal-image'
              src={selectedImage.src}
              alt={selectedImage.alt}
            />

            <figcaption className='modal-caption'>
              {selectedImage.description}
            </figcaption>
          </figure>
        )}
      </dialog>

      <div className='gallery'>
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
      </div>
    </section>
  );
}

export default Gallery;

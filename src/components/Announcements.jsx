import { useCallback, useEffect, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import '../styles/Announcements.css';
import data from '../data/announcements.json';

function Announcements() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: 'start',
    containScroll: 'trimSnaps',
    dragFree: false,
    loop: false,
  });

  const [prevDisabled, setPrevDisabled] = useState(true);
  const [nextDisabled, setNextDisabled] = useState(true);

  const scrollPrev = useCallback(() => {
    emblaApi?.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    emblaApi?.scrollNext();
  }, [emblaApi]);

  const updateButtons = useCallback((api) => {
    setPrevDisabled(!api.canScrollPrev());
    setNextDisabled(!api.canScrollNext());
  }, []);

  useEffect(() => {
    if (!emblaApi) return;

    const updateOnFrame = () => {
      updateButtons(emblaApi);
    };

    const frameId = requestAnimationFrame(updateOnFrame);

    emblaApi.on('select', updateButtons);
    emblaApi.on('reInit', updateButtons);

    return () => {
      cancelAnimationFrame(frameId);
      emblaApi.off('select', updateButtons);
      emblaApi.off('reInit', updateButtons);
    };
  }, [emblaApi, updateButtons]);

  return (
    <section className='announcements-section' id='announcements'>
      <div className='announcements-top'>
        <h2 className='section-heading'>Announcements</h2>

        <div
          className='announcements-controls'
          aria-label='Announcement controls'
        >
          <button
            className='announcements-button'
            type='button'
            onClick={scrollPrev}
            disabled={prevDisabled}
            aria-label='Previous announcement'
          >
            Prev
          </button>

          <button
            className='announcements-button'
            type='button'
            onClick={scrollNext}
            disabled={nextDisabled}
            aria-label='Next announcement'
          >
            Next
          </button>
        </div>
      </div>

      <div className='announcements-carousel' ref={emblaRef}>
        <div className='announcements-track'>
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
      </div>
    </section>
  );
}

export default Announcements;

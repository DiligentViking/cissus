import '../styles/Hero.css';

const stats = [
  { value: '12+', label: 'Prayer nights' },
  { value: '40+', label: 'People welcomed' },
  { value: '3', label: 'Upcoming gatherings' },
];

function Hero() {
  return (
    <section className='hero'>
      <img
        className='hero-image'
        src='/src/assets/revy-dog.jpg'
        alt='Revy smiling'
      />

      <div className='hero-content'>
        <p className='hero-kicker'>Prayer • Community • Encouragement</p>
        <h2 className='hero-title'>
          Gathering people with warmth and purpose.
        </h2>
        <p className='hero-text'>
          Revy creates space for young adults to pray, grow, and build
          meaningful community together.
        </p>

        <div className='hero-stats' aria-label='Community highlights'>
          {stats.map((stat) => (
            <div className='hero-stat' key={stat.label}>
              <strong className='hero-stat-value'>{stat.value}</strong>
              <span className='hero-stat-label'>{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Hero;

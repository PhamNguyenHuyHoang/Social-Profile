import { useEffect, useRef } from 'react';
import type { CSSProperties } from 'react';
import whaleArtwork from './assets/blue-whale.png';
import cloudArtwork from './assets/moving-cloud-banks.png';

const stars = Array.from({ length: 132 }, (_, index) => ({
  left: `${(index * 73.17 + 7) % 100}%`,
  top: `${(index * 47.31 + 3) % 75}%`,
  size: `${index % 11 === 0 ? 3.2 : index % 4 === 0 ? 2.2 : 1.25}px`,
  delay: `${(index * 1.73) % 7}s`,
  duration: `${3.2 + (index % 6) * .8}s`,
  opacity: .38 + (index % 5) * .1,
}));

const waves = [
  'M-40 34 C 100 5 190 56 330 30 S 560 4 700 33 S 930 60 1070 28 S 1300 4 1450 34',
  'M-50 74 C 90 44 205 95 345 70 S 575 43 715 73 S 945 99 1085 67 S 1315 44 1460 75',
  'M-30 116 C 110 86 220 136 360 112 S 590 85 730 115 S 960 141 1100 109 S 1330 86 1470 117',
  'M-45 160 C 95 130 205 181 345 156 S 575 129 715 159 S 945 185 1085 153 S 1315 130 1460 161',
  'M-30 207 C 110 177 220 227 360 203 S 590 176 730 206 S 960 232 1100 200 S 1330 177 1470 208',
  'M-60 252 C 80 222 190 273 330 248 S 560 221 700 251 S 930 277 1070 245 S 1300 222 1450 253',
];

function AnimatedOceanBackground() {
  const cursorLayer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const layer = cursorLayer.current;
    if (!layer) return;
    let lastTrailAt = 0;
    const addSpark = (x: number, y: number, size = 3) => {
      const spark = document.createElement('i');
      spark.className = 'cursor-spark';
      spark.style.left = `${x}px`;
      spark.style.top = `${y}px`;
      spark.style.setProperty('--spark-size', `${size}px`);
      layer.appendChild(spark);
      window.setTimeout(() => spark.remove(), 900);
    };
    const onPointerMove = (event: PointerEvent) => {
      if (event.clientY > window.innerHeight * .76) return;
      const now = performance.now();
      if (now - lastTrailAt < 42) return;
      lastTrailAt = now;
      addSpark(event.clientX, event.clientY, 1.6 + Math.random() * 1.7);
      if (Math.random() > .45) addSpark(event.clientX + (Math.random() - .5) * 18, event.clientY + (Math.random() - .5) * 18, 1.2 + Math.random() * 1.3);
    };
    const onPointerDown = (event: PointerEvent) => {
      if (event.clientY > window.innerHeight * .76) return;
      for (let index = 0; index < 7; index += 1) {
        window.setTimeout(() => addSpark(event.clientX + (Math.random() - .5) * 42, event.clientY + (Math.random() - .5) * 42, 1.8 + Math.random() * 2.2), index * 26);
      }
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
    };
  }, []);

  return (
    <div className="animated-ocean-background" aria-hidden="true">
      <div className="ocean-sky" />
      <div className="moon-glow"><svg viewBox="0 0 100 100"><path d="M65 8a42 42 0 1 0 28 68A39 39 0 0 1 65 8Z" /></svg></div>
      <div className="ambient-stars">
        {stars.map((star, index) => (
          <span className={`ambient-star ${index % 13 === 0 ? 'ambient-star-cross' : ''}`} key={index} style={{ left: star.left, top: star.top, width: star.size, height: star.size, opacity: star.opacity, animationDelay: star.delay, animationDuration: star.duration } as CSSProperties} />
        ))}
      </div>
      <div className="cloud-art cloud-art-first"><img src={cloudArtwork} alt="" /></div>
      <div className="cloud-art cloud-art-second"><img src={cloudArtwork} alt="" /></div>
      <div className="horizon-glow" />
      <div className="ocean-surface">
        <svg className="ocean-wave-svg" viewBox="0 0 1400 300" preserveAspectRatio="none">
          {waves.map((path, index) => <path className={`ocean-wave-trace ocean-wave-trace-${index % 3}`} d={path} key={index} style={{ animationDelay: `${index * -.9}s` }} />)}
        </svg>
        <div className="ocean-current-glow" />
      </div>
      <div className="whale-path whale-path-large"><img className="ocean-whale" src={whaleArtwork} alt="" /></div>
      <div className="whale-path whale-path-small"><img className="ocean-whale" src={whaleArtwork} alt="" /></div>
      <div className="cursor-spark-layer" ref={cursorLayer} />
    </div>
  );
}

export default AnimatedOceanBackground;

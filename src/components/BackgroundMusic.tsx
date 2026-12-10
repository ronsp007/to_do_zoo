import { useState } from 'react';

import styles from './BackgroundMusic.module.css';

const base = import.meta.env.BASE_URL;

const tracks = [
  { name: 'Christmas', src: `${base}Sounds/xmas.wav` },
  { name: 'Elevator', src: `${base}Sounds/elevator.wav` },
  { name: 'Waves', src: `${base}Sounds/ocean.mp3` }
];

function BackgroundMusic() {
  const [current, setCurrent] = useState(0);
  const [isOpen, setIsOpen] = useState(false);

  return (
    //Knapp med musiknot som öppnar och stänger musikspelaren/låtväljaren
    <div className={styles.wrapper}>
      <button
        className={styles.toggleButton}
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Music controls"
      >
        🎵
      </button>

      {/* Penelen med inställningar för musiken, är öppen eller stängd beroende på tillstånd, skriver ut knapparna för låtval på liknande sätt som länderna i lab1 */}
      <div className={`${styles.panel} ${isOpen ? '' : styles.hidden}`}>
        <div className={styles.trackButtons}>
          {tracks.map((track, i) => (
            <button
              key={track.name}
              onClick={() => setCurrent(i)}
              disabled={i === current}
            >
              {track.name}
            </button>
          ))}
        </div>

        <audio src={tracks[current].src} controls loop autoPlay />
      </div>
    </div>
  );
}

export default BackgroundMusic;

import { useEffect, useRef, useState } from 'react';

import styles from './Timer.module.css';

import { usePlayer } from './PlayerContext';

import generalStyles from './GeneralStyles.module.css';
import coin from './assets/coin.svg';

const pointSound = new Audio('/Sounds/points.mp3');

function Timer() {
  const [newPoints, setNewPoints] =useState(0);
  const [isOpen, setIsOpen] = useState(false);

  const {addCoins }= usePlayer();
  const [isRunning, setIsRunning] = useState(false); //Är timern igång eller inte
  const [elapsedTime, setElapsedTime] = useState(0); //Tid som gått sedan timern startades
  const intervalIdRef = useRef<number | null>(null); //Referens till intervallet som körs för att uppdatera tiden
  const startTimeRef = useRef<number>(0); //Referens till tiden när timern startades
  const [points, setPoints] = useState(0); //Poäng som användaren har tjänat in genom att låta timern räkna upp
  const [watchType, setWatchType] = useState('countUp'); //Typ av timer, antingen "countUp" eller "countDown"
  const [countdownTime, setCountdownTime] = useState(500); //Tid som timern ska räkna ner från, i millisekunder


  


  useEffect(() => {
    {
      /*Id för den timer som körs så att den gå att stanna, rensas efteråt
      Om timer räknar ner och mer eller lika mycket tid har gått som var inställd
      så stängs timern av och användaren får poäng*/
    }
    if (isRunning) {
      intervalIdRef.current = setInterval(() => {
        const elapsed = Date.now() - startTimeRef.current;
        setElapsedTime(elapsed);

        if (watchType === 'countDown' && elapsedTime >= countdownTime) {
          
          setIsRunning(false);

          const earned = Math.floor(elapsedTime / 1000);
          setPoints((prevPoints) => prevPoints + earned);
          addCoins(earned);
          triggerAnimation();
          //setCurrency((prev) => prev + earned);
          setElapsedTime(0);
          setNewPoints(earned);
          setIsOpen(true);
        }
      }, 10);
    }

    return () => {
      if (intervalIdRef.current !== null) {
        clearInterval(intervalIdRef.current);
      }
    };
  }, [isRunning, watchType, countdownTime, elapsedTime]);

  function start() {
    {
      /*Sätter tid som gått till 0 startar timer/sätter referenspunkt till vad tiden var när timern startades*/
    }
    if (isRunning) {
      return; // Don't start if already running
    }

    if (watchType === 'countDown' && countdownTime <= 0) {
      return; // Don't start countdown if time is 0 or less
    }

    setElapsedTime(0);
    startTimeRef.current = Date.now();
    setIsRunning(true);
  }

  function stop() {
    {
      /*Stoppa timern och uppdatera poängen om det är en upp räknande timer
      Stoppa timer utan att ge poäng om räknar ner*/
    }
    if (!isRunning) {
      return;
    }
    setIsRunning(false);
    if (watchType === 'countUp') {
          const earned = Math.floor(elapsedTime / 1000);
          setPoints((prevPoints) => prevPoints + earned);
          addCoins(earned);
          pointSound.play();
          //setCurrency((prev) => prev + earned);
          setNewPoints(earned);
          triggerAnimation();
    }
    setElapsedTime(0);
  }

  function reset() {
    setElapsedTime(0);
    setIsRunning(false);
    setPoints(0); // Reset points to 0
    setCountdownTime(0); // Reset countdown time to 0
  }

  function formatTime(ms: number) {
    {
      /*Omvandlar millisekunder till timmar, minuter och sekunder
      returnerar i tiden i klockformat hh:mm:ss*/
    }
    const hours = Math.floor(ms / (1000 * 60 * 60));
    const minutes = Math.floor((ms / (1000 * 60)) % 60);
    const seconds = Math.floor((ms / 1000) % 60);

    const hh = String(hours).padStart(2, '0');
    const mm = String(minutes).padStart(2, '0');
    const ss = String(seconds).padStart(2, '0');

    return `${hh}:${mm}:${ss}`;
  }

  let displayTime: number;
  {
    /*Räknar ut tiden som ska visas på klockan*/
  }
  if (watchType === 'countDown') {
    displayTime = Math.max(countdownTime - elapsedTime, 0);
  } else {
    displayTime = elapsedTime;
  }

  function handleStartStorp() {
    {
      /*Hanterar start och stopp av timern när det görs av en och samma knapp*/
    }
    if (isRunning) {
      stop();
      setIsOpen(true);
    } else {
      start();
      setIsOpen(false);
      setNewPoints(0);
    }
  }
  const totalseconds = Math.floor(countdownTime / 1000);
  const inputHours = Math.floor(totalseconds / 3600);
  const inputMinutes = Math.floor((totalseconds % 3600) / 60);
  const inputSeconds = totalseconds % 60;

  function updateCountdownTime(h: number, m: number, s: number) {
    const total = Math.max(0, h * 3600 + m * 60 + s);
    setCountdownTime(total * 1000);
  }

  // for animating coins, trigger button in Item
  const { player } = usePlayer();
    const [animate, setAnimate] = useState(false);
    function triggerAnimation() {
        setAnimate(true);
        setTimeout(() => {
            setAnimate(false);
        }, 500);
    }

  return (
    <>
      {/*Allt ovantför vita rutan*/}
      <header className={styles.topBar}>
        <button onClick={reset}>Reset</button>
        <p className={styles.points}>Points: {points}</p>
      </header>

      <div className={generalStyles.coinbox}>
            <div className={generalStyles.coins}>
                <img src={coin} alt="coin" className={animate ? generalStyles.animate : ""}/>
                <h2>{player.coins}</h2>
            </div>
        </div>

      {/*Main innehåller vita rutan och focusknappen, section är den vita rutan*/}
      <main className={styles.container}>
        <section className={styles.timer}>
          <h1 className={styles.timerHeader}>Timer</h1>

          {/*Popup for currency earned*/}
          <div className ={styles.pointsPopup}> 
            {isOpen && (<div>You made {newPoints} gold coins!</div>)}
          </div>

          {/*Klockan där tiden visas*/}
          <section className={styles.display}>
            <time>{formatTime(displayTime)}</time>
          </section>

          {/*Test input för att ändra timerns tid*/}
          {watchType === 'countDown' && (
            <fieldset className={styles.timeInputs}>
              <input
                type="number"
                min={0}
                value={inputHours}
                onChange={(e) =>
                  updateCountdownTime(Number(e.target.value), inputMinutes, inputSeconds)
                }
                disabled={isRunning}
                aria-label="Timmar"
              />
              <div className={styles.timeSeparator}>:</div>
              <input
                type="number"
                min={0}
                value={inputMinutes}
                onChange={(e) =>
                  updateCountdownTime(inputHours, Number(e.target.value), inputSeconds)
                }
                disabled={isRunning}
                aria-label="Minuter"
              />
              <div className={styles.timeSeparator}>:</div>
              <input
                type="number"
                min={0}
                value={inputSeconds}
                onChange={(e) =>
                  updateCountdownTime(inputHours, inputMinutes, Number(e.target.value))
                }
                disabled={isRunning}
                aria-label="Sekunder"
              />
            </fieldset>
          )}

          {/*Knappar för att ändra timertyp, upp eller ner*/}
          <nav className={styles.watchTypeSelector}>
            <button
              onClick={() => {setWatchType('countUp'); setIsOpen(false);}}
              className={`${styles.watchTypeButton} ${
                watchType === 'countUp' ? styles.selected : ''
              }`}
            >
              Count up
            </button>
            <button
              onClick={() => {
                setWatchType('countDown');
                setCountdownTime(0);
                setIsOpen(false);
                
              }}
              className={`${styles.watchTypeButton} ${
                watchType === 'countDown' ? styles.selected : ''
              }`}
            >
              Count down
            </button>
          </nav>



        </section>

        {/*Foucus knappen*/}
        <button onClick={handleStartStorp} className={styles.focusButton}>
          {isRunning ? 'Done' : 'Focus'}
        </button>
      </main>
    </>
  );
}
export default Timer;

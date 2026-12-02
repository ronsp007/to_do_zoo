import { useState } from 'react';
import styles from './Infobox.module.css';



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
        ❓
      </button>

      {/* Penelen med inställningar för musiken, är öppen eller stängd beroende på tillstånd, skriver ut knapparna för låtval på liknande sätt som länderna i lab1 */}
      <div className={`${styles.panel} ${isOpen ? '' : styles.hidden}`}>
        <h2>Info</h2>
        <p>Hello! and welcome to ToDoZoo, here you can manage your tasks and keep track of your progress.</p>

        <h2 >Wardrobe</h2>
        <p>In the wardrob tab you can manage your clothing items and frind's shape and color.</p>

        <h2>ToDo list</h2>
        <p>In the ToDo list you can create, edit, and delete your tasks.</p>

        <h2>Home</h2>
        <p>This is your homescreen where you can see your friends and all their wonderful accessories.</p>

        <h2>Timer</h2>
        <p>The count down timer rewards you for the time you've spent on your tasks.
            The count down timer let you set a specific time and only rewards you if you finish all of it.
        </p>

        <h2>Statistics</h2>
        <p>here there will be some statistics about your progress.</p>

        

      </div>
    </div>
  );
}

export default BackgroundMusic;
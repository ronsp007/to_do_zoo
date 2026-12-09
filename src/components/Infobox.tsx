import { useState } from 'react';

import styles from './Infobox.module.css';
import { useLocation } from 'react-router';

{/*All info som visas i inforutan, en för varje sida med titel och text*/}
const pageInfo: Record<string, { title: string; text: string }> = {
  '/to_do_zoo': {
    title: 'Welcome',
    text: 'Hello! and welcome to ToDoZoo. Log in or register to get started.',
  },
  '/to_do_zoo/login': {
    title: 'Login',
    text: 'Log in with your email and password to continue.',
  },
  '/to_do_zoo/register': {
    title: 'Register',
    text: 'Create an account to start managing your tasks and friends.',
  },
  '/to_do_zoo/home': {
    title: 'Home',
    text: 'This is your homescreen where you can see your friends and all their wonderful accessories.',
  },
  '/to_do_zoo/store': {
    title: 'Store',
    text: 'Here you can buy clothing items and change the appearance of your friend.',
  },
  '/to_do_zoo/todo': {
    title: 'ToDo list',
    text: 'In the ToDo list you can create, edit, and delete your tasks. You recieve coins for compleated tasks!',
  },
  '/to_do_zoo/timer': {
    title: 'Timer',
    text: "The count up timer rewards you with a coin for every minute you spend on a task. You can start and stop the timer as you wish. The count down timer lets you set a time limit for your task, and when the time is up, you will be rewarded with a coin. If you stop the count down timer early you will not be rewarded any coins.",
  },
  '/to_do_zoo/settings': {
    title: 'Settings',
    text: 'Here you can change your settings.',
  },
};

// Visas om sidan inte finns i listan ovan
const fallback = {
  title: 'Info',
  text: 'Hello! and welcome to ToDoZoo, here you can manage your tasks and keep track of your progress.',
};



function Infobox() {

  const [isOpen, setIsOpen] = useState(false);
  const {pathname} = useLocation();

  const info = pageInfo[pathname] ?? fallback;

  

  return (
    //Knapp med frågetecken som öppnar och stänger inforutan
    <div className={styles.wrapper}>
      <button
        className={styles.toggleButton}
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Info"

      >
        ❓
      </button>

      {/* Panelen med infotexten, som varierar beroende vilken sida användaren är på */}
      <div className={`${styles.panel} ${isOpen ? '' : styles.hidden}`}>
          <h2>{info.title}</h2>
          <p>{info.text}</p>
      </div>
    </div>
  );
}

export default Infobox;
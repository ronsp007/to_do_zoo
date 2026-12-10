//imports
import { useState } from 'react';

import coin from './assets/coin.svg';
import generalStyles from './GeneralStyles.module.css';
import { usePlayer } from './PlayerContext';
import styles from './Todolist.module.css';

//TODOLIST function
function Todolist() {
  const [newTask, setNewTask] = useState<string>('');

  //function for handling actions when checking/unchecking the checkbox
  function handleCheckBox(id: number, done: boolean) {
    if (!done) {
      triggerAnimation();
    }
    checkedTask(id, done);
  }

  //function for adding tasks to the list
  function handleAddTask() {
    addTask(newTask);
    setNewTask(''); //sets the inputfield empty after adding
  }

  //for animating coins
  const { player, addTask, deleteTask, checkedTask } = usePlayer();
  const [animate, setAnimate] = useState(false);
  function triggerAnimation() {
    setAnimate(true);
    setTimeout(() => {
      setAnimate(false);
    }, 500);
  }

  return (
    <>
      {/*header - with title, coins, etc*/}
      <header className={generalStyles.header}>
        <h1>To-Do List </h1>
        <div className={generalStyles.coinbox}>
          <div className={generalStyles.coins}>
            <img src={coin} alt="coin" className={animate ? generalStyles.animate : ''} />
            <h2>{player.coins}</h2>
          </div>
        </div>
      </header>

      {/*mainDivs*/}
      <div>
        <div
          className={generalStyles.pageContainer}
          style={{ backgroundColor: '#f4e9ed', borderColor: '#efacba' }}
        >
          {/*taskbar - with inputfield, add button, etc*/}
          <div className={styles.addTaskBar}>
            <input
              className={styles.inputField}
              type="text"
              placeholder="Enter a task..."
              value={newTask}
              onChange={(event) => setNewTask(event.target.value)}
            />
            <button className={styles.addButton} onClick={() => handleAddTask()}>
              Add
            </button>
          </div>

          {/*list - with tasks, checkbox, delete button, etc*/}
          <ul className={styles.ul}>
            {player.tasks.map((task) => (
              <li className={styles.toDoList} key={task.id}>
                <input
                  type="checkbox"
                  className={styles.checkbox}
                  checked={task.done}
                  onChange={() => handleCheckBox(task.id, task.done)}
                />
                {/*css styling - linethrough and grey when checked*/}
                <span
                  className={styles.task}
                  style={{
                    textDecoration: task.done ? 'line-through' : 'none',

                    color: task.done ? 'gray' : 'black'
                  }}
                >
                  {task.label}
                </span>
                <button
                  className={styles.deleteButton}
                  onClick={() => deleteTask(task.id)}
                >
                  x
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}

export default Todolist;

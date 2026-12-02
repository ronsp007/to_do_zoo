
import styles from './Todolist.module.css';

import { useState } from "react";

import { usePlayer } from './PlayerContext';

import generalStyles from './GeneralStyles.module.css';
import coin from './assets/coin.svg';

//import ToDoList from "./assets/ToDoList.svg";

/*
type Task = {
  id: number; 
  label: string;
  done: boolean;
}*/

function Todolist() {
    const [newTask, setNewTask] = useState<string>("");
    console.log(newTask);

    /*
    function addTask() {
        if (newTask.trim() !== "") {
           const task: Task = {
            id: Date.now(),
            label: newTask,
            done: false
           };
            
            setTasks(t => [...t, task]);
            setNewTask("");
        }
    }

    function deleteTask(index: number) {

        setTasks(tasks.filter(task => task.id !== index));
    }

    function checkedTask(index: number, done: boolean) {
        if (done){
            addCoins(-10);
        } else {
            triggerAnimation();
            addCoins(10); //lägger till 5 coins (minus fungerar också)
        }
        
        setTasks(tasks.map(task => {

            if(task.id == index) {
                return {
                    ...task,
                    done: !task.done
                };
            } else {
                return task;
            }
        }

            //task.id === index
           // ? {...task, done: !task.done}
           // : task
        ));

    }

    //function currencyUpdate(){
   //      if(tasks.done) {

    //     }
    */

   // }
    function handleCheckBox(id:number, done:boolean){
        if(!done){
            triggerAnimation();
        }

        checkedTask(id, done);

    }

    function handleAddTask(){
         addTask(newTask);
         setNewTask("");
    }


    // for animating coins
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
        <header className={generalStyles.header}>

        </header>
        
        <div className={styles.assets} >
            <div className={generalStyles.coinbox}>
                <div className={generalStyles.coins}>
                    <img src={coin} alt="coin" className={animate ? generalStyles.animate : ""}/>
                    <h2>{player.coins}</h2>
                </div>
            </div>
            
            <div className={styles.mainDiv}>
                
                
                <div className={styles.addTaskBar}>
                    <input
                        className={styles.inputField}
                        type="text"
                        placeholder ="Enter a task..."
                        value={newTask}
                        onChange={(event) => setNewTask(event.target.value)}/>
                    <button
                        className={styles.addButton}
                        onClick={() => handleAddTask()}>
                        Add
                    </button>

                </div>

                <ul className={styles.ul}>
                    {player.tasks.map((task) =>
                        <li className={styles.toDoList} key={task.id}>
                            <input
                                type="checkbox"
                                className={styles.checkbox}
                                checked={task.done}
                                onChange={() => handleCheckBox(task.id, task.done)}>
                            </input>
                            <span className={styles.task}
                                style={{
                                    textDecoration: task.done
                                    ? "line-through"
                                    : "none",

                                    color: task.done
                                    ? "gray"
                                    : "black"
                                }}
                            
                            >{task.label}
                            </span>
                            <button
                                className={styles.deleteButton}
                                onClick={() => deleteTask(task.id)}>
                                x
                            </button>
                        </li>
                    
                    )}
                </ul>

            </div>
        
        </div>
        
        </>
    );
}

export default Todolist;

//<img src={ToDoList} alt="ToDoList" />
//<img className={styles.background} src={ToDoList} alt="TODOLIST"/>
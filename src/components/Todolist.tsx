
import styles from './Todolist.module.css';

import { useState } from "react";

import { usePlayer } from './PlayerContext';

interface Task {
  id: number; 
  label: string;
  done: boolean;
}

function Todolist() {

    

    const [tasks, setTasks] = useState<Task[]>([]);
    const [newTask, setNewTask] = useState<string>("");

    const {player, addCoins }= usePlayer();

    console.log(newTask);
    console.log(tasks);

    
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

    function checkedTask(index: number) {
        
        addCoins(5); //lägger till 5 coins (minus fungerar också)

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


   // }


    return (
        <>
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
                    onClick={addTask}>
                    Add
                </button>

            </div>

            <ul className={styles.ul}>
                {tasks.map((task) =>
                    <li className={styles.toDoList} key={task.id}>
                        <input
                            type="checkbox"
                            className={styles.checkbox}
                            checked={task.done}
                            onChange={() => checkedTask(task.id)}>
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
        </>
    );
}

export default Todolist;

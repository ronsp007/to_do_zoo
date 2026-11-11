import styles from './Todolist.module.css';

import { useState } from "react";


function Todolist() {

    const [tasks, setTasks] = useState<string[]>([]);
    const [newTask, setNewTask] = useState<string>("");
    console.log(newTask);
    console.log(tasks);

    
    function addTask() {
        if (newTask.trim() !== "") {
            setTasks(t => [...t, newTask]);
            setNewTask("");
        }
    
    }

    function deleteTask(index: number) {

        const updatedTasks = tasks.filter((_, i) => i !== index);
        setTasks(updatedTasks);

    }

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

            <ul>
                {tasks.map((task, index) =>
                    <li className={styles.toDoList} key={index}>
                        <input
                            type="checkbox"
                            className={styles.checkbox}>
                        </input>
                        <span className={styles.task}>{task}</span>
                        <button
                            className={styles.deleteButton}
                            onClick={() => deleteTask(index)}>
                            Delete
                        </button>
                    </li>
                
                )}
            </ul>

        </div>
        </>
    );
}

export default Todolist;

//<input onChange={(event) => addTask(event.target.value)} />

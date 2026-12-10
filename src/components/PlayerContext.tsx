
import { createContext, useContext, useState } from "react";
import type { ItemType } from "../types/CharacterItem";
import { useAuth } from "./Signup/AuthContext";

import { useEffect } from "react";
import { onValue,ref,off,update } from "firebase/database";
import {db} from "../firebase";

import {createDefaultPlayer} from "./Signup/UserData";

// creates type EquippedItems, K is type of item like hat etc, color is stored as an index
type EquippedItems = { 
    [K in ItemType] : {
        itemId: number | null;
        color: number;
    };
};

type Task = {
  id: number; 
  label: string;
  done: boolean;
}

// creates type Player
export type Player = {
    coins: number;
    ownedItems: number[];
    equipped: EquippedItems;
    tasks: Task[];
    numberOfTasksDone: number;
};

// creates type PlayerContextType containing Player and its functions
type PlayerContextType = {
    player: Player;
    loading: boolean;
    buyItem: (itemId: number, price: number) => void;
    equipItem: (itemId: number | null, type: keyof EquippedItems) => void;
    setItemColor: ( type: keyof EquippedItems, color: number ) => void;
    addCoins: (amount:number) => void;

    addTask: (label:string) => void;
    deleteTask: (taskId:number) => void;
    checkedTask: (taskId:number, done:boolean) => void; 
};

const PlayerContext = createContext<PlayerContextType | null>(null);

export function PlayerProvider({ children, }: { children: React.ReactNode; }) {
    
    // sets the start values of player
    const [player, setPlayer] = useState<Player>(createDefaultPlayer()); //createDefaultPlayer ligger Signup/Userdata

    const [loading, setLoading] = useState(true);
    const [loadedUserId, setLoadedUserId] = useState<string | null>(null)

    const {user} = useAuth();    //gets the current signed in user 
    console.log("\nCurrent user: ", user?.email, "\n");

    //hämtar datan för spelaren från databasen
    useEffect(() => { 

        if(!user){ //kontrollerar om en användare är inloggad
            setLoading(false);
            return;
        }
    
        const playerRef = ref(db, "users/" + user.uid + "/player"); //referens till datan för användaren

        onValue(playerRef, (snapshot) => { //onValue kollar på datan i databasen där playerRef pekar, snapshot representerar datan på databasen
                const data = snapshot.val(); //hämtar datan, sparas i data
                //console.log("Firebase player data", data);

                if (data) {
                    setPlayer({
                        //ger default värderna så att alla variabler finns med till spelaren lokalt 
                        ...createDefaultPlayer(), //för att säkerställa att gamla användare får med nya variabler.
                        ...data, //skriver över informationen som finns med det som är sparat på databasen
                        
                        equipped : {
                            ...createDefaultPlayer().equipped,
                            ...data.equipped,
                        },
                   
                    });
                }
                setLoadedUserId(user.uid); //sparar vilken användardata som är laddad
                setLoading(false);
            }
        ); 

        return () => { //tar bort lyssnare
            off(playerRef);
        };

    }, [user]); //Dependancy-array, när user(inloggad användare) ändras så körs funktionen

    //autosparing, när player, user, loadedUserID ändras så sparas datan
    useEffect(()=>{ 
        //Kollar först att någon är inloggad och att det stämmer överens med datan som är lokalt sparad för player
        if(!user) return;
        if(loadedUserId !== user.uid) return;

        //console.log("Saving player for: ", user.email);

        update(
            ref(db, "users/" + user.uid), {player}
        );
    }, [player, user, loadedUserId]);


    function addTask(label:string) {
        if (label.trim() !== "") {
           const task: Task = {
            id: Date.now(),
            label: label,
            done: false
           };
            
             setPlayer((prev) => ({
            ...prev, 
            tasks:[...prev.tasks, task],
            }));

        }
    }

    function deleteTask(taskId: number) {

        setPlayer((prev) => ({
            ...prev, 
            tasks: prev.tasks.filter(
                task => task.id !== taskId,
            ),
        }))
    }

    function checkedTask(taskId: number, done:boolean) {

        setPlayer(prev => ({
            ...prev, 

            numberOfTasksDone:
                done ? prev.numberOfTasksDone - 1 : prev.numberOfTasksDone + 1,

            coins:
                done ? prev.coins - 10 : prev.coins + 10,

            tasks: prev.tasks.map(task => {
                if(task.id === taskId){
                    return{
                        ...task,
                        done: !task.done
                    };
                } else{
                    return task;
                }
            }),
        }))


    }

    // for buying an item
    function buyItem( itemId: number, price: number) {
        setPlayer((prev) => ({
            ...prev, 
            coins: prev.coins - price,
            ownedItems: [...prev.ownedItems, itemId,],
        }));
    }

    // for equipping an item
    function equipItem( itemId: number | null, type: keyof EquippedItems) {
        setPlayer((prev) => ({
            ...prev,
            equipped: {...prev.equipped, [type]: {...prev.equipped[type],itemId, color: 0}},
        }));
    }

    // for setting the color of an item
    function setItemColor( type: keyof EquippedItems, color: number ) {
        setPlayer((prev) => ({
            ...prev,
            equipped: {...prev.equipped, [type]: {...prev.equipped[type], color}}
        }))
    }

    function addCoins(amount:number){
        setPlayer((prev) => ({ //prev = current value of player
            ...prev,
            coins: prev.coins + amount,
        }));
    }

    // makes context available to other components inside provider
    return (
        <PlayerContext.Provider value={{ player, loading, buyItem, equipItem, setItemColor, addCoins, addTask, deleteTask, checkedTask }}>
            {children}
        </PlayerContext.Provider>
    );
}

// custom React hook that gives components easy access to PlayerContext
export function usePlayer() {
    const context = useContext(PlayerContext);
    if(!context) {
        throw new Error("usePlayer must be used inside PlayerProvider");
    }

    return context;
}




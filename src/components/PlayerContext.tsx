
import { createContext, useContext, useState } from "react";
import type { ItemType } from "../types/CharacterItem";
import { useAuth } from "./Signup/AuthContext";

import { useEffect } from "react";
import { onValue,ref,update } from "firebase/database";
import {db} from "../firebase";

import {createDefaultPlayer} from "./Signup/UserData";


// creates type EquippedItems, K is type of item like hat etc, color is stored as an index
type EquippedItems = { 
    [K in ItemType] : {
        itemId: number | null;
        color: number;
    };
};

// creates type Player
export type Player = {
    coins: number;
    ownedItems: number[];
    equipped: EquippedItems;
};

// creates type PlayerContextType containing Player and its functions
type PlayerContextType = {
    player: Player;
    loading: boolean;
    buyItem: (itemId: number, price: number) => void;
    equipItem: (itemId: number | null, type: keyof EquippedItems) => void;
    setItemColor: ( type: keyof EquippedItems, color: number ) => void;
    addCoins: (amount:number) => void;
};

const PlayerContext = createContext<PlayerContextType | null>(null);

export function PlayerProvider({ children, }: { children: React.ReactNode; }) {
    
    // sets the start values of player
    const [player, setPlayer] = useState<Player>({coins: 500, ownedItems: [2, 8, 17], equipped: {
        head: {itemId: 2, color: 0},
        body: {itemId: 8, color: 0},
        eyes: {itemId: 17, color: 0},
        ears: {itemId: null, color: 0},
        nose: {itemId: null, color: 0},
        tail: {itemId: null, color: 0},
        hat: {itemId: null, color: 0}, 
        neckwear:{itemId: null, color: 0},      
    },});

    const [loading, setLoading] = useState(true);
    //const [hasLoadedPlayer, setHasLoadedPlayer] = useState(false);
    const [loadedUserId, setLoadedUserId] = useState<string | null>(null)

   //gets the current signed in user 
    const {user} = useAuth();
    console.log("\nCurrent user: ", user?.email, "\n");

    useEffect(() => {
        if(!user){
            setLoading(false);
            return;
        }
        console.log("Player before loading:", player);

        //setHasLoadedPlayer(false);
        setPlayer(createDefaultPlayer()); //resets player state

        const playerRef = ref(db, "users/" + user.uid + "/player");

        const unsubscribe = onValue(
            playerRef, (snapshot) => {
                const data = snapshot.val();
                console.log("Firebase player data", data);

                if (data) {
                    setPlayer(data);
                }
                setLoadedUserId(user.uid);
                setLoading(false);
            }
        );        
    }, [user]);

    useEffect(()=>{
        if(!user){
            return;
        }
        if(loadedUserId !== user.uid) return;

        console.log("Saving player for: ", user.email);

        update(
            ref(db, "users/" + user.uid), {player}
        );
    }, [player, user, loadedUserId]);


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
        <PlayerContext.Provider value={{ player, loading, buyItem, equipItem, setItemColor, addCoins }}>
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




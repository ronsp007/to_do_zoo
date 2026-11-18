import { createContext, useContext, useState } from "react";
import type { ItemType } from "../types/CharacterItem";

type EquippedItems = { 
    [K in ItemType] : number | null;
};

type Player = {
    coins: number;
    ownedItems: number[];
    equipped: EquippedItems;
};

type PlayerContextType = {
    player: Player;
    buyItem: (itemId: number, price: number) => void;
    equipItem: (itemId: number, type: keyof EquippedItems) => void;
};

const PlayerContext = createContext<PlayerContextType | null>(null);

export function PlayerProvider({ children, }: { children: React.ReactNode; }) {
    const [player, setPlayer] = useState<Player>({coins: 500, ownedItems: [2], equipped: {hat: null, shoes: null, animal: 2},});

    function buyItem( itemId: number, price: number) {
        setPlayer((prev) => ({
            ...prev, 
            coins: prev.coins - price,
            ownedItems: [...prev.ownedItems, itemId,],
        }));
    }

    function equipItem( itemId: number, type: keyof EquippedItems) {
        setPlayer((prev) => ({
            ...prev,
            equipped: {...prev.equipped, [type]: itemId,},
        }));
    }

    return (
        <PlayerContext.Provider value={{ player, buyItem, equipItem, }}>
            {children}
        </PlayerContext.Provider>
    );
}

export function usePlayer() {
    const context = useContext(PlayerContext);
    if(!context) {
        throw new Error("usePlayer must be used inside PlayerProvider");
    }

    return context;
}
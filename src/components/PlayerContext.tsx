//import { off, onValue, ref, update } from 'firebase/database';
import { createContext, useContext } from 'react';

//import { useEffect } from 'react';
//import { db } from '../firebase';
import type { ItemType } from '../types/CharacterItem';
//import { createDefaultPlayer } from './signup/UserData';
//import { useAuth } from './signup/UseUser';

// creates type EquippedItems, K is type of item like hat etc, color is stored as an index
export type EquippedItems = Record<
  ItemType,
  {
    itemId: number | null;
    color: number;
  }
>;

export interface Task {
  id: number;
  label: string;
  done: boolean;
}

// creates type Player
export interface Player {
  coins: number;
  ownedItems: number[];
  equipped: EquippedItems;
  tasks: Task[];
  numberOfTasksDone: number;
}

// creates type PlayerContextType containing Player and its functions
interface PlayerContextType {
  player: Player;
  //loading: boolean;
  buyItem: (itemId: number, price: number) => void;
  equipItem: (itemId: number | null, type: keyof EquippedItems) => void;
  setItemColor: (type: keyof EquippedItems, color: number) => void;
  addCoins: (amount: number) => void;

  addTask: (label: string) => void;
  deleteTask: (taskId: number) => void;
  checkedTask: (taskId: number, done: boolean) => void;
}

export const PlayerContext = createContext<PlayerContextType | null>(null);

// custom React hook that gives components easy access to PlayerContext
export function usePlayer() {
  const context = useContext(PlayerContext);
  if (!context) {
    throw new Error('usePlayer must be used inside PlayerProvider');
  }

  return context;
}

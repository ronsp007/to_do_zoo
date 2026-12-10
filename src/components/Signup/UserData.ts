/**
 * Standardvärden för Player och användardata  
 */

import type {Player} from "../PlayerContext";

export function createDefaultPlayer(): Player {
        return {
            coins: 500,
            ownedItems: [2, 8, 17], 
            tasks: [],
            numberOfTasksDone: 0,
            equipped: {
                head: {itemId: 2, color: 0},
                body: {itemId: 8, color: 0},
                eyes: {itemId: 17, color: 0},
                ears: {itemId: null, color: 0},
                nose: {itemId: null, color: 0},
                tail: {itemId: null, color: 0},
                hat: {itemId: null, color: 0}, 
                neckwear:{itemId: null, color: 0}, 
                background: {itemId: 38, color: 0}
            }
    };
}

export function createDefaultUserData(email:string, username:string) {
    return {
        email,
        username,
        player: createDefaultPlayer(),
        
    };
}
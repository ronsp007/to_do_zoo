export type ItemType = | "head" | "body" | "eyes" | "ears" | "nose" | "tail" | "hat" | "neckwear" | "background";

export interface CharacterItem {
    id: number;
    filename: string;
    type: ItemType;
    price: number;
    colors: string[];
}
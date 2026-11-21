export type ItemType = | "animal" | "hat" | "necklace";

export interface CharacterItem {
    id: number;
    filename: string;
    type: ItemType;
    price: number;
    colors: string[];
}
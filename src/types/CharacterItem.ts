export type ItemType = | "animal" | "hat" | "shoes";

export interface CharacterItem {
    id: number;
    filename: string;
    type: ItemType;
    price: number;
    colors: string[];
}
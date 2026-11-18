

export interface UserData { //Här behöver jag ha in vektorn från todolist och Profile från PlayerContext
    username: string;
    money: number;
    

}

export function createDefaultUserData(username:string): UserData {
    return {
        username,
        money: 0
    }
}
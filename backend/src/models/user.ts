import { db } from "../db";

export interface Users { //define interface for de users
    id: number;
    username: string;
    password_hash: string;
}

//create user function met als argumenten de username en gehashde wachtwoord
export function createUser(username: string, password_hash: string) {
    db.prepare('INSERT INTO users(username, password_hash) VALUES (?, ?)').run(username, password_hash); //deze moet je nog ff gaan begrijpen
}
//zoek user function 
export function findUserbyUsername(username: string) {
    return db.prepare('SELECT * FROM users WHERE username = ?').get(username) as Users | undefined;
}

// sql query om de username te zoeken in de database als hij niet gevonden wordt returned hij undefined


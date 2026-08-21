import { db } from "../db";

export interface Users {
    id: number;
    username: string;
    password_hash: string;
}


export function createUser(username: string, password_hash: string) {
    db.prepare('INSERT INTO users(username, password_hash) VALUES (?, ?)').run(username, password_hash);
}

export function findUserbyUsername(username: string) {
    return db.prepare('SELECT * FROM users WHERE username = ?').get(username) as Users | undefined;
}


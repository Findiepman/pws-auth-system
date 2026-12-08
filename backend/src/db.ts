//declare database


import Database from 'better-sqlite3'

export const db = new Database('data.db');
db.pragma('journal_mode = WAL');

db.exec(`
    CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        password_hash TEXT NOT NULL,
        username TEXT NOT NULL UNIQUE
    
    )
    `);

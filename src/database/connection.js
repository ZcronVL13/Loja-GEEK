import Database from 'better-sqlite3';

const dbPath = process.env.DATABASE_PATH || './db/database.sqlite3';
const db = new Database(dbPath);

db.pragma('foreign_keys = ON');

export default db;

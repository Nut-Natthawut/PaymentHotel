import Database from 'better-sqlite3';

const dbName = 'exam.db';

const db = new Database(dbName, {
    verbose: console.log
});

console.log(`Connected to local database: ${dbName}`);

export default db;
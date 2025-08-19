import { Database } from 'sqlite3';

export function runMigration004(db: Database): Promise<void> {
  return new Promise((resolve, reject) => {
    db.run(`
      ALTER TABLE patient_histories 
      ADD COLUMN doctor_id INTEGER
    `, (err) => {
      if (err) {
        console.error('Error adding doctor_id column to patient_histories:', err);
        reject(err);
      } else {
        console.log('Successfully added doctor_id column to patient_histories table');
        resolve();
      }
    });
  });
}
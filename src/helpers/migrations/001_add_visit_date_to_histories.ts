import { Database } from 'sqlite3';

export function runMigration001(db: Database): Promise<void> {
  return new Promise((resolve, reject) => {
    console.log('Running migration 001: Add visit_date to patient_histories');
    
    db.serialize(() => {
      // Check if the column already exists
      db.get(`PRAGMA table_info(patient_histories)`, (err, result) => {
        if (err) {
          reject(err);
          return;
        }

        // Get all columns
        db.all(`PRAGMA table_info(patient_histories)`, (err, columns: any[]) => {
          if (err) {
            reject(err);
            return;
          }

          // Check if visit_date column exists
          const hasVisitDate = columns.some(col => col.name === 'visit_date');
          
          if (!hasVisitDate) {
            // Add the visit_date column
            db.run(`ALTER TABLE patient_histories ADD COLUMN visit_date DATE`, (err) => {
              if (err) {
                console.error('Error adding visit_date column:', err);
                reject(err);
              } else {
                console.log('Successfully added visit_date column to patient_histories');
                
                // Set default date for existing records (current date)
                db.run(`UPDATE patient_histories SET visit_date = date('now') WHERE visit_date IS NULL`, (err) => {
                  if (err) {
                    console.error('Error setting default visit_date for existing records:', err);
                    reject(err);
                  } else {
                    console.log('Set default visit_date for existing records');
                    resolve();
                  }
                });
              }
            });
          } else {
            console.log('visit_date column already exists, skipping migration');
            resolve();
          }
        });
      });
    });
  });
}
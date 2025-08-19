import db from '../helpers/databaseHelper';
import { Guardian, GuardianResponse, CreateGuardianRequest, PatientGuardian, PatientWithGuardiansResponse, UpdateGuardianRequest } from '../types/guardianTypes';

export class GuardianService {
    static async createGuardian(request: CreateGuardianRequest): Promise<GuardianResponse> {
        return new Promise((resolve, reject) => {
            if (!request.guardian.fullname || request.guardian.fullname.trim() === '') {
                resolve({ success: false, message: 'Please input guardian fullname' });
                return;
            }
            if (!request.guardian.phone_number || request.guardian.phone_number.trim() === '') {
                resolve({ success: false, message: 'Please input guardian phone number' });
                return;
            }
            if (!request.relation || request.relation.trim() === '') {
                resolve({ success: false, message: 'Please specify relation to patient' });
                return;
            }

            db.serialize(() => {
                db.run('BEGIN TRANSACTION');

                db.run(
                    'INSERT INTO guardians (fullname, occupation, phone_number) VALUES (?, ?, ?)',
                    [request.guardian.fullname, request.guardian.occupation || '', request.guardian.phone_number],
                    function(err) {
                        if (err) {
                            db.run('ROLLBACK');
                            reject({ success: false, message: 'Failed to create guardian' });
                            return;
                        }

                        const guardianId = this.lastID;

                        db.run(
                            'INSERT INTO patient_guardian (patient_id, guardian_id, relation) VALUES (?, ?, ?)',
                            [request.patientId, guardianId, request.relation],
                            function(err) {
                                if (err) {
                                    db.run('ROLLBACK');
                                    reject({ success: false, message: 'Failed to link guardian to patient' });
                                    return;
                                }

                                db.run('COMMIT');
                                resolve({ 
                                    success: true, 
                                    message: 'Guardian created and linked successfully',
                                    guardian: { ...request.guardian, id: guardianId }
                                });
                            }
                        );
                    }
                );
            });
        });
    }

    static async getPatientWithGuardians(patientId: number): Promise<PatientWithGuardiansResponse> {
        return new Promise((resolve, reject) => {
            db.get(
                'SELECT * FROM patients WHERE id = ?',
                [patientId],
                (err, patientRow: any) => {
                    if (err) {
                        reject({ success: false, message: 'Failed to fetch patient details' });
                        return;
                    }

                    if (!patientRow) {
                        reject({ success: false, message: 'Patient not found' });
                        return;
                    }

                    db.all(
                        `SELECT g.*, pg.relation 
                         FROM guardians g 
                         JOIN patient_guardian pg ON g.id = pg.guardian_id 
                         WHERE pg.patient_id = ?`,
                        [patientId],
                        (err, guardianRows: any[]) => {
                            if (err) {
                                reject({ success: false, message: 'Failed to fetch guardian details' });
                                return;
                            }

                            const guardians: PatientGuardian[] = guardianRows.map(row => ({
                                guardian: {
                                    id: row.id,
                                    fullname: row.fullname,
                                    occupation: row.occupation,
                                    phone_number: row.phone_number
                                },
                                relation: row.relation
                            }));

                            resolve({
                                success: true,
                                message: '',
                                patient: patientRow,
                                guardians: guardians
                            });
                        }
                    );
                }
            );
        });
    }

    static async updateGuardian(request: UpdateGuardianRequest): Promise<GuardianResponse> {
        return new Promise((resolve, reject) => {
            if (!request.guardian.fullname || request.guardian.fullname.trim() === '') {
                resolve({ success: false, message: 'Please input guardian fullname' });
                return;
            }
            if (!request.guardian.phone_number || request.guardian.phone_number.trim() === '') {
                resolve({ success: false, message: 'Please input guardian phone number' });
                return;
            }
            if (!request.relation || request.relation.trim() === '') {
                resolve({ success: false, message: 'Please specify relation to patient' });
                return;
            }

            db.serialize(() => {
                db.run('BEGIN TRANSACTION');

                db.run(
                    'UPDATE guardians SET fullname = ?, occupation = ?, phone_number = ? WHERE id = ?',
                    [request.guardian.fullname, request.guardian.occupation || '', request.guardian.phone_number, request.guardianId],
                    function(err) {
                        if (err) {
                            db.run('ROLLBACK');
                            reject({ success: false, message: 'Failed to update guardian' });
                            return;
                        }

                        if (this.changes === 0) {
                            db.run('ROLLBACK');
                            reject({ success: false, message: 'Guardian not found' });
                            return;
                        }

                        db.run(
                            'UPDATE patient_guardian SET relation = ? WHERE guardian_id = ?',
                            [request.relation, request.guardianId],
                            function(err) {
                                if (err) {
                                    db.run('ROLLBACK');
                                    reject({ success: false, message: 'Failed to update guardian relation' });
                                    return;
                                }

                                db.run('COMMIT');
                                resolve({ 
                                    success: true, 
                                    message: 'Guardian updated successfully',
                                    guardian: { ...request.guardian, id: request.guardianId }
                                });
                            }
                        );
                    }
                );
            });
        });
    }
}
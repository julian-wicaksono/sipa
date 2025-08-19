import db from '../helpers/databaseHelper';
import { PatientHistory, CreateHistoryRequest, HistoryResponse, HistoryListResponse, PatientHistorySummary, HistorySummaryResponse } from '../types/historyTypes';

export class HistoryService {
    static async createHistory(request: CreateHistoryRequest): Promise<HistoryResponse> {
        return new Promise((resolve, reject) => {
            if (!request.symptoms || request.symptoms.trim() === '') {
                resolve({ success: false, message: 'Please enter symptoms' });
                return;
            }
            if (!request.diagnosis || request.diagnosis.trim() === '') {
                resolve({ success: false, message: 'Please enter diagnosis' });
                return;
            }
            if (!request.treatment || request.treatment.trim() === '') {
                resolve({ success: false, message: 'Please enter treatment' });
                return;
            }

            db.run(
                'INSERT INTO patient_histories (patient_id, visit_date, symptoms, diagnosis, treatment, doctor_id) VALUES (?, ?, ?, ?, ?, ?)',
                [request.patientId, request.visitDate, request.symptoms, request.diagnosis, request.treatment, request.doctorId],
                function(err) {
                    if (err) {
                        reject({ success: false, message: 'Failed to create patient history' });
                        return;
                    }

                    const historyId = this.lastID;
                    resolve({ 
                        success: true, 
                        message: 'Patient history created successfully',
                        history: {
                            id: historyId,
                            patient_id: request.patientId,
                            visit_date: request.visitDate,
                            symptoms: request.symptoms,
                            diagnosis: request.diagnosis,
                            treatment: request.treatment,
                            doctor_id: request.doctorId
                        }
                    });
                }
            );
        });
    }

    static async getPatientHistories(patientId: number): Promise<HistoryListResponse> {
        return new Promise((resolve, reject) => {
            const query = `
                SELECT 
                    h.*,
                    u.username as doctor_name
                FROM patient_histories h
                LEFT JOIN users u ON h.doctor_id = u.id
                WHERE h.patient_id = ? 
                ORDER BY h.visit_date DESC, h.id DESC
            `;
            
            db.all(query, [patientId], (err, rows: any[]) => {
                if (err) {
                    reject({ success: false, message: 'Failed to fetch patient histories', histories: [] });
                    return;
                }
                
                const histories: PatientHistory[] = rows.map(row => ({
                    id: row.id,
                    patient_id: row.patient_id,
                    visit_date: row.visit_date,
                    symptoms: row.symptoms,
                    diagnosis: row.diagnosis,
                    treatment: row.treatment,
                    doctor_id: row.doctor_id,
                    doctor_name: row.doctor_name
                }));
                
                resolve({ success: true, message: '', histories });
            });
        });
    }

    static async updateHistory(historyId: number, historyData: Omit<PatientHistory, 'id' | 'patient_id'>): Promise<HistoryResponse> {
        return new Promise((resolve, reject) => {
            if (!historyData.symptoms || historyData.symptoms.trim() === '') {
                resolve({ success: false, message: 'Please enter symptoms' });
                return;
            }
            if (!historyData.diagnosis || historyData.diagnosis.trim() === '') {
                resolve({ success: false, message: 'Please enter diagnosis' });
                return;
            }
            if (!historyData.treatment || historyData.treatment.trim() === '') {
                resolve({ success: false, message: 'Please enter treatment' });
                return;
            }

            db.run(
                'UPDATE patient_histories SET visit_date = ?, symptoms = ?, diagnosis = ?, treatment = ?, doctor_id = ? WHERE id = ?',
                [historyData.visit_date, historyData.symptoms, historyData.diagnosis, historyData.treatment, historyData.doctor_id, historyId],
                function(err) {
                    if (err) {
                        reject({ success: false, message: 'Failed to update patient history' });
                        return;
                    }
                    if (this.changes === 0) {
                        reject({ success: false, message: 'History record not found' });
                        return;
                    }
                    resolve({ 
                        success: true, 
                        message: 'Patient history updated successfully'
                    });
                }
            );
        });
    }

    static async deleteHistory(historyId: number): Promise<HistoryResponse> {
        return new Promise((resolve, reject) => {
            db.run(
                'DELETE FROM patient_histories WHERE id = ?',
                [historyId],
                function(err) {
                    if (err) {
                        reject({ success: false, message: 'Failed to delete patient history' });
                        return;
                    }
                    if (this.changes === 0) {
                        reject({ success: false, message: 'History record not found' });
                        return;
                    }
                    resolve({ 
                        success: true, 
                        message: 'Patient history deleted successfully'
                    });
                }
            );
        });
    }

    static async getPatientHistorySummary(patientId: number): Promise<HistorySummaryResponse> {
        return new Promise((resolve, reject) => {
            const query = `
                SELECT 
                    h.id, 
                    h.visit_date, 
                    h.diagnosis,
                    u.username as doctor_name
                FROM patient_histories h
                LEFT JOIN users u ON h.doctor_id = u.id
                WHERE h.patient_id = ? 
                ORDER BY h.visit_date DESC, h.id DESC 
                LIMIT 10
            `;
            
            db.all(query, [patientId], (err, rows: any[]) => {
                if (err) {
                    reject({ success: false, message: 'Failed to fetch patient history summary', histories: [] });
                    return;
                }
                
                const histories: PatientHistorySummary[] = rows.map(row => ({
                    id: row.id,
                    visit_date: row.visit_date,
                    diagnosis: row.diagnosis,
                    doctor_name: row.doctor_name
                }));
                
                resolve({ success: true, message: '', histories });
            });
        });
    }

    static async getHistoryDetail(historyId: number): Promise<{ success: boolean; message: string; history?: PatientHistory; patient?: any }> {
        return new Promise((resolve, reject) => {
            const query = `
                SELECT 
                    h.*,
                    p.id as patient_id,
                    p.fullname as patient_fullname,
                    p.nickname as patient_nickname,
                    p.birthdate as patient_birthdate,
                    p.prefix as patient_prefix,
                    p.phone_number as patient_phone_number,
                    u.username as doctor_name
                FROM patient_histories h
                INNER JOIN patients p ON h.patient_id = p.id
                LEFT JOIN users u ON h.doctor_id = u.id
                WHERE h.id = ?
            `;
            
            db.get(query, [historyId], (err, row: any) => {
                if (err) {
                    reject({ success: false, message: 'Failed to fetch history detail' });
                    return;
                }
                if (!row) {
                    resolve({ success: false, message: 'History record not found' });
                    return;
                }

                const history: PatientHistory = {
                    id: row.id,
                    patient_id: row.patient_id,
                    visit_date: row.visit_date,
                    symptoms: row.symptoms,
                    diagnosis: row.diagnosis,
                    treatment: row.treatment,
                    doctor_id: row.doctor_id,
                    doctor_name: row.doctor_name
                };

                const patient = {
                    id: row.patient_id,
                    fullname: row.patient_fullname,
                    nickname: row.patient_nickname,
                    birthdate: row.patient_birthdate,
                    prefix: row.patient_prefix,
                    phone_number: row.patient_phone_number
                };

                resolve({ 
                    success: true, 
                    message: '', 
                    history,
                    patient
                });
            });
        });
    }
}
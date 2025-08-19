import db from '../helpers/databaseHelper';
import { Patient, PatientResponse, PatientsListResponse } from '../types/patientTypes';
import { GeneralResponse } from 'src/types/generalTypes';

export class PatientService{
    static async insertPatient(patient: Patient): Promise<GeneralResponse> {
        return new Promise((resolve, reject) => {
            if (patient.fullname == ''){
                resolve({ success: false, message: 'Please input fullname'})
                return;
            }
            if (patient.birthdate == null){
                resolve({ success: false, message: 'Please input birth date'})
                return;
            }

            db.run(
            'INSERT INTO patients (fullname, nickname, birthdate, prefix, phone_number) VALUES (?, ?, ?, ?, ?)',
            [patient.fullname, patient.nickname, patient.birthdate, patient.prefix, patient.phone_number],
            (err) => {
                if (err) {
                    reject({ success: false, message: 'Gagal menyimpan data pasien' });
                    return;
                }
                resolve({ success: true, message: 'Data pasien berhasil ditambahkan' });
            }
            );
        });
    }

    static async getPatientByID(id: number): Promise<PatientResponse> {
        return new Promise((resolve, reject) => {
            db.get<Patient>(
                'SELECT * FROM patients WHERE id = ?',
                [id],
                async (err, row: Patient) => {
                if (err) {
                    reject({ success: false, message: "Gagal mengambil data pasien" ,patient: {}});
                    return;
                }
        
                if (!row) {
                    reject({ success: false, message: "Data pasien tidak ditemukan",patient: {}});
                    return;
                }
                resolve({ success: true, message: "", patient: row})
            });
        });
    }

    static async getAllPatients(): Promise<PatientsListResponse> {
        return new Promise((resolve, reject) => {
            db.all<Patient>(
                'SELECT * FROM patients ORDER BY fullname ASC',
                [],
                (err, rows: Patient[]) => {
                    if (err) {
                        reject({ success: false, message: "Gagal mengambil data pasien", patients: [] });
                        return;
                    }
                    resolve({ success: true, message: "", patients: rows || [] });
                }
            );
        });
    }

    static async updatePatient(id: number, patient: Patient): Promise<GeneralResponse> {
        return new Promise((resolve, reject) => {
            if (patient.fullname == ''){
                resolve({ success: false, message: 'Please input fullname'})
                return;
            }
            if (patient.birthdate == null){
                resolve({ success: false, message: 'Please input birth date'})
                return;
            }

            db.run(
                'UPDATE patients SET fullname = ?, nickname = ?, birthdate = ?, prefix = ?, phone_number = ? WHERE id = ?',
                [patient.fullname, patient.nickname, patient.birthdate, patient.prefix, patient.phone_number, id],
                function(err) {
                    if (err) {
                        reject({ success: false, message: 'Gagal memperbarui data pasien' });
                        return;
                    }
                    if (this.changes === 0) {
                        reject({ success: false, message: 'Data pasien tidak ditemukan' });
                        return;
                    }
                    resolve({ success: true, message: 'Data pasien berhasil diperbarui' });
                }
            );
        });
    }

    static async deletePatient(id: number): Promise<GeneralResponse> {
        return new Promise((resolve, reject) => {
            db.run(
                'DELETE FROM patients WHERE id = ?',
                [id],
                function(err) {
                    if (err) {
                        reject({ success: false, message: 'Gagal menghapus data pasien' });
                        return;
                    }
                    if (this.changes === 0) {
                        reject({ success: false, message: 'Data pasien tidak ditemukan' });
                        return;
                    }
                    resolve({ success: true, message: 'Data pasien berhasil dihapus' });
                }
            );
        });
    }

    
}
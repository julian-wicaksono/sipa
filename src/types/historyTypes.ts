export interface PatientHistory {
    id: number;
    patient_id: number;
    visit_date: string;
    symptoms: string;
    diagnosis: string;
    treatment: string;
    doctor_id?: number;
    doctor_name?: string;
}

export interface HistoryFormData {
    visitDate: string;
    symptoms: string;
    diagnosis: string;
    treatment: string;
    doctorId?: number;
}

export interface CreateHistoryRequest {
    patientId: number;
    visitDate: string;
    symptoms: string;
    diagnosis: string;
    treatment: string;
    doctorId?: number;
}

export interface HistoryResponse {
    success: boolean;
    message: string;
    history?: PatientHistory;
}

export interface HistoryListResponse {
    success: boolean;
    message: string;
    histories: PatientHistory[];
}

export interface PatientHistorySummary {
    id: number;
    visit_date: string;
    diagnosis: string;
    doctor_name?: string;
}

export interface HistorySummaryResponse {
    success: boolean;
    message: string;
    histories: PatientHistorySummary[];
}
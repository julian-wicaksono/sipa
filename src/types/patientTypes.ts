export interface Patient {
    id: number;
    fullname: string;
    nickname: string;
    prefix: number;
    birthdate: Date;
    phone_number?: string;
}

export interface PatientFormData {
    fullname: string;
    nickname: string;
    birthdate: string;
    prefix: number;
    phone_number: string;
}

export interface PatientResponse {
    success: boolean;
    message: string;
    patient: Patient;
}

export interface PatientsListResponse {
    success: boolean;
    message: string;
    patients: Patient[];
}

export const COUNTRY_PREFIXES = [
    { value: 62, label: '+62 (Indonesia)' },
    { value: 1, label: '+1 (US/Canada)' },
    { value: 44, label: '+44 (UK)' },
    { value: 81, label: '+81 (Japan)' },
    { value: 86, label: '+86 (China)' },
    { value: 91, label: '+91 (India)' },
    { value: 65, label: '+65 (Singapore)' },
    { value: 60, label: '+60 (Malaysia)' }
];

export interface Guardian {
    id: number;
    fullname: string;
    occupation: string;
    phone_number: string;
}

export interface PatientGuardian {
    guardian: Guardian;
    relation: string;
}

export const formatPhonePrefix = (prefix: number): string => {
    const prefixes: { [key: number]: string } = {
        62: '+62 (Indonesia)',
        1: '+1 (US/Canada)',
        44: '+44 (UK)',
        81: '+81 (Japan)',
        86: '+86 (China)',
        91: '+91 (India)',
        65: '+65 (Singapore)',
        60: '+60 (Malaysia)',
    };
    return prefixes[prefix] || `+${prefix}`;
};
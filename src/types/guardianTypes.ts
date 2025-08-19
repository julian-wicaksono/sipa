export interface Guardian {
    id: number;
    fullname: string;
    occupation: string;
    phone_number: string;
}

export interface GuardianCreateData {
    fullname: string;
    occupation: string;
    phone_number: string;
}

export interface GuardianFormData {
    fullname: string;
    occupation: string;
    phone_number: string;
    relation: string;
}

export const getRelationOptions = (t: (key: string) => string) => [
    { value: '', label: t('guardian.selectRelation') },
    { value: 'Father', label: t('guardian.father') },
    { value: 'Mother', label: t('guardian.mother') },
    { value: 'Grandfather', label: t('guardian.grandfather') },
    { value: 'Grandmother', label: t('guardian.grandmother') },
    { value: 'Uncle', label: t('guardian.uncle') },
    { value: 'Aunt', label: t('guardian.aunt') },
    { value: 'Sibling', label: t('guardian.sibling') },
    { value: 'Spouse', label: t('guardian.spouse') },
    { value: 'Other', label: t('guardian.other') }
];

export interface GuardianResponse {
    success: boolean;
    message: string;
    guardian?: Guardian;
}

export interface CreateGuardianRequest {
    guardian: Guardian;
    patientId: number;
    relation: string;
}

export interface PatientGuardian {
    guardian: Guardian;
    relation: string;
}

export interface PatientWithGuardiansResponse {
    success: boolean;
    message: string;
    patient?: any;
    guardians?: PatientGuardian[];
}

export interface UpdateGuardianRequest {
    guardianId: number;
    guardian: Guardian;
    relation: string;
}
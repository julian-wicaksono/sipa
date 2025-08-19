import { useState, useEffect } from 'react';
import { Patient, Guardian, PatientGuardian, formatPhonePrefix } from '../../../types/patientTypes';
import { PatientHistorySummary } from '../../../types/historyTypes';

export const usePatientDetails = (patientId: number) => {
  const [patient, setPatient] = useState<Patient | null>(null);
  const [guardians, setGuardians] = useState<PatientGuardian[]>([]);
  const [historySummary, setHistorySummary] = useState<PatientHistorySummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingHistories, setLoadingHistories] = useState(false);
  const [error, setError] = useState('');
  const [editingPatient, setEditingPatient] = useState(false);
  const [editingGuardian, setEditingGuardian] = useState<{ guardian: Guardian; relation: string } | null>(null);
  const [addingGuardian, setAddingGuardian] = useState(false);
  const [message, setMessage] = useState('');

  const loadPatientDetails = async () => {
    try {
      setLoading(true);
      const result = await window.electronAPI.getPatientWithGuardians(patientId);
      if (result.success) {
        setPatient(result.patient);
        setGuardians(result.guardians || []);
        setError('');
      } else {
        setError(result.message);
      }
    } catch (err: any) {
      setError('Error loading patient details: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const loadPatientHistories = async () => {
    try {
      setLoadingHistories(true);
      const result = await window.electronAPI.getPatientHistorySummary(patientId);
      if (result.success) {
        setHistorySummary(result.histories || []);
      } else {
        console.error('Error loading history summary:', result.message);
      }
    } catch (err: any) {
      console.error('Error loading patient history summary:', err.message);
    } finally {
      setLoadingHistories(false);
    }
  };

  const handleEditPatient = () => {
    setEditingPatient(true);
  };

  const handleEditGuardian = (guardian: Guardian, relation: string) => {
    setEditingGuardian({ guardian, relation });
  };

  const handleUpdatePatient = async (id: number, patientData: any) => {
    try {
      const result = await window.electronAPI.updatePatient(id, patientData);
      if (result.success) {
        setMessage('Patient updated successfully!');
        setEditingPatient(false);
        loadPatientDetails();
        loadPatientHistories();
        setTimeout(() => setMessage(''), 3000);
      } else {
        setMessage(result.message);
      }
    } catch (error: any) {
      setMessage('Error updating patient: ' + error.message);
    }
  };

  const handleUpdateGuardian = async (guardianId: number, guardianData: any) => {
    try {
      const result = await window.electronAPI.updateGuardian({
        guardianId: guardianId,
        guardian: {
          fullname: guardianData.fullname,
          occupation: guardianData.occupation,
          phone_number: guardianData.phone_number
        },
        relation: guardianData.relation
      });
      
      if (result.success) {
        setMessage('Guardian updated successfully!');
        setEditingGuardian(null);
        loadPatientDetails();
        loadPatientHistories();
        setTimeout(() => setMessage(''), 3000);
      } else {
        setMessage(result.message);
      }
    } catch (error: any) {
      setMessage('Error updating guardian: ' + error.message);
    }
  };

  const handleAddGuardian = async (guardianData: any) => {
    try {
      const result = await window.electronAPI.createGuardian({
        guardian: {
          fullname: guardianData.fullname,
          occupation: guardianData.occupation,
          phone_number: guardianData.phone_number
        },
        patientId: patientId,
        relation: guardianData.relation
      });
      
      if (result.success) {
        setMessage('Guardian added successfully!');
        setAddingGuardian(false);
        loadPatientDetails();
        setTimeout(() => setMessage(''), 3000);
      } else {
        setMessage(result.message);
      }
    } catch (error: any) {
      setMessage('Error adding guardian: ' + error.message);
    }
  };

  const handleCancelEdit = () => {
    setEditingPatient(false);
    setEditingGuardian(null);
    setAddingGuardian(false);
  };

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('id-ID');
  };

  useEffect(() => {
    loadPatientDetails();
    loadPatientHistories();
  }, [patientId]);

  return {
    // State
    patient,
    guardians,
    historySummary,
    loading,
    loadingHistories,
    error,
    editingPatient,
    editingGuardian,
    addingGuardian,
    message,
    // Functions
    loadPatientDetails,
    handleEditPatient,
    handleEditGuardian,
    handleUpdatePatient,
    handleUpdateGuardian,
    handleAddGuardian,
    handleCancelEdit,
    formatDate,
    formatPhonePrefix,
    setAddingGuardian
  };
};
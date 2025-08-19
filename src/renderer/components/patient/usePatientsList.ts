import { useState, useEffect } from 'react';
import { Patient } from '../../../types/patientTypes';

export const usePatientsList = () => {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [viewingPatientId, setViewingPatientId] = useState<number | null>(null);
  const [viewingHistoryPatientId, setViewingHistoryPatientId] = useState<number | null>(null);
  const [addingHistoryPatientId, setAddingHistoryPatientId] = useState<number | null>(null);
  const [message, setMessage] = useState('');

  const loadPatients = async () => {
    try {
      setLoading(true);
      const result = await window.electronAPI.getAllPatients();
      if (result.success) {
        setPatients(result.patients);
        setError('');
      } else {
        setError(result.message);
      }
    } catch (err: any) {
      setError('Error loading patients: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleViewPatientLocal = (patientId: number, onViewPatient?: (patientId: number) => void) => {
    if (onViewPatient) {
      onViewPatient(patientId);
    } else {
      setViewingPatientId(patientId);
    }
  };

  const handleViewHistory = (patientId: number) => {
    setViewingHistoryPatientId(patientId);
  };

  const handleAddHistory = (patientId: number) => {
    setAddingHistoryPatientId(patientId);
  };

  const handleCreateHistory = async (patientId: number, historyData: any) => {
    try {
      const result = await window.electronAPI.createHistory({
        patientId: patientId,
        visitDate: historyData.visitDate,
        symptoms: historyData.symptoms,
        diagnosis: historyData.diagnosis,
        treatment: historyData.treatment,
        doctorId: historyData.doctorId
      });
      if (result.success) {
        setMessage('Patient history added successfully!');
        setAddingHistoryPatientId(null);
        setTimeout(() => setMessage(''), 3000);
      } else {
        setMessage(result.message);
      }
    } catch (error: any) {
      setMessage('Error adding patient history: ' + error.message);
    }
  };

  const handleDeletePatient = async (id: number, patientName: string) => {
    if (window.confirm(`Are you sure you want to delete ${patientName}? This action cannot be undone.`)) {
      try {
        const result = await window.electronAPI.deletePatient(id);
        if (result.success) {
          setMessage('Patient deleted successfully!');
          loadPatients(); // Refresh the list
          setTimeout(() => setMessage(''), 3000);
        } else {
          setMessage(result.message);
        }
      } catch (error: any) {
        setMessage('Error deleting patient: ' + error.message);
      }
    }
  };

  const handleCancelAddHistory = () => {
    setAddingHistoryPatientId(null);
  };

  const handleBackFromDetails = () => {
    setViewingPatientId(null);
  };

  const handleBackFromHistory = () => {
    setViewingHistoryPatientId(null);
  };

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('id-ID');
  };

  const formatPhonePrefix = (prefix: number) => {
    const prefixes: { [key: number]: string } = {
      62: '+62 (Indonesia)',
      1: '+1 (US/Canada)',
      44: '+44 (UK)',
      // Add more prefixes as needed
    };
    return prefixes[prefix] || `+${prefix}`;
  };

  useEffect(() => {
    loadPatients();
  }, []);

  return {
    // State
    patients,
    loading,
    error,
    viewingPatientId,
    viewingHistoryPatientId,
    addingHistoryPatientId,
    message,
    // Functions
    loadPatients,
    handleViewPatientLocal,
    handleViewHistory,
    handleAddHistory,
    handleCreateHistory,
    handleDeletePatient,
    handleCancelAddHistory,
    handleBackFromDetails,
    handleBackFromHistory,
    formatDate,
    formatPhonePrefix
  };
};
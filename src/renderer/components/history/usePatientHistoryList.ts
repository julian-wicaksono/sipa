import { useState, useEffect } from 'react';
import { HistoryFormData, PatientHistory } from '../../../types/historyTypes';
import { Patient } from '../../../types/patientTypes';

export const usePatientHistoryList = (patientId: number) => {
  const [patient, setPatient] = useState<Patient | null>(null);
  const [histories, setHistories] = useState<PatientHistory[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingHistories, setLoadingHistories] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingHistory, setEditingHistory] = useState<PatientHistory | null>(null);

  const loadPatientInfo = async () => {
    try {
      setLoading(true);
      const result = await window.electronAPI.getPatient(patientId);
      if (result.success) {
        setPatient(result.patient);
        setError('');
      } else {
        setError(result.message);
      }
    } catch (err: any) {
      setError('Error loading patient info: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const loadPatientHistories = async () => {
    try {
      setLoadingHistories(true);
      const result = await window.electronAPI.getPatientHistories(patientId);
      if (result.success) {
        setHistories(result.histories || []);
      } else {
        setError(result.message);
      }
    } catch (err: any) {
      setError('Error loading patient histories: ' + err.message);
    } finally {
      setLoadingHistories(false);
    }
  };

  const handleDeleteHistory = async (historyId: number) => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this medical history record? This action cannot be undone.'
    );
    
    if (!confirmed) return;

    try {
      const result = await window.electronAPI.deleteHistory(historyId);
      if (result.success) {
        setMessage('Medical history deleted successfully!');
        loadPatientHistories(); // Refresh the list
        setTimeout(() => setMessage(''), 3000);
      } else {
        setMessage(result.message);
      }
    } catch (error: any) {
      setMessage('Error deleting history: ' + error.message);
    }
  };

  const handleCreateHistory = async (historyData: HistoryFormData) => {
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
        setMessage('Medical history created successfully!');
        setShowAddForm(false);
        loadPatientHistories(); // Refresh the list
        setTimeout(() => setMessage(''), 3000);
      } else {
        setMessage(result.message);
      }
    } catch (error: any) {
      setMessage('Error creating history: ' + error.message);
    }
  };

  const handleShowAddForm = () => {
    setShowAddForm(true);
  };

  const handleCancelAddForm = () => {
    setShowAddForm(false);
  };

  const handleEditHistory = (history: PatientHistory) => {
    setEditingHistory(history);
  };

  const handleUpdateHistory = async (historyId: number, historyData: HistoryFormData) => {
    try {
      const result = await window.electronAPI.updateHistory(historyId, {
        visitDate: historyData.visitDate,
        symptoms: historyData.symptoms,
        diagnosis: historyData.diagnosis,
        treatment: historyData.treatment,
        doctorId: historyData.doctorId
      });
      
      if (result.success) {
        setMessage('Medical history updated successfully!');
        setEditingHistory(null);
        loadPatientHistories(); // Refresh the list
        setTimeout(() => setMessage(''), 3000);
      } else {
        setMessage(result.message);
      }
    } catch (error: any) {
      setMessage('Error updating history: ' + error.message);
    }
  };

  const handleCancelEdit = () => {
    setEditingHistory(null);
  };

  const handleRetry = () => {
    loadPatientInfo();
    loadPatientHistories();
  };

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('id-ID');
  };

  const formatVisitDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('id-ID');
  };

  useEffect(() => {
    loadPatientInfo();
    loadPatientHistories();
  }, [patientId]);

  return {
    // State
    patient,
    histories,
    loading,
    loadingHistories,
    error,
    message,
    showAddForm,
    editingHistory,
    // Functions
    loadPatientInfo,
    loadPatientHistories,
    handleDeleteHistory,
    handleCreateHistory,
    handleShowAddForm,
    handleCancelAddForm,
    handleEditHistory,
    handleUpdateHistory,
    handleCancelEdit,
    handleRetry,
    formatDate,
    formatVisitDate
  };
};
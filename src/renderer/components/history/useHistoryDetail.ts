import { useState, useEffect } from 'react';
import { PatientHistory, HistoryFormData } from '../../../types/historyTypes';
import { Patient } from '../../../types/patientTypes';

export const useHistoryDetail = (historyId: number) => {
  const [history, setHistory] = useState<PatientHistory | null>(null);
  const [patient, setPatient] = useState<Patient | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editing, setEditing] = useState(false);
  const [message, setMessage] = useState('');

  const loadHistoryDetail = async () => {
    try {
      setLoading(true);
      const result = await window.electronAPI.getHistoryDetail(historyId);
      if (result.success) {
        setHistory(result.history);
        setPatient(result.patient);
        setError('');
      } else {
        setError(result.message);
      }
    } catch (err: any) {
      setError('Error loading history detail: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('id-ID');
  };

  const formatVisitDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('id-ID');
  };

  const handleEdit = () => {
    setEditing(true);
  };

  const handleCancelEdit = () => {
    setEditing(false);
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
        setEditing(false);
        loadHistoryDetail(); // Refresh the data
        setTimeout(() => setMessage(''), 3000);
      } else {
        setMessage(result.message);
      }
    } catch (error: any) {
      setMessage('Error updating history: ' + error.message);
    }
  };

  useEffect(() => {
    loadHistoryDetail();
  }, [historyId]);

  return {
    // State
    history,
    patient,
    loading,
    error,
    editing,
    message,
    // Functions
    loadHistoryDetail,
    formatDate,
    formatVisitDate,
    handleEdit,
    handleCancelEdit,
    handleUpdateHistory
  };
};
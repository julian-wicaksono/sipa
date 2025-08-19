import { useState } from 'react';
import { HistoryFormData, PatientHistory } from '../../../types/historyTypes';

export const useEditHistory = (
  initialHistory: PatientHistory,
  onSubmit: (historyId: number, historyData: HistoryFormData) => void
) => {
  const [formData, setFormData] = useState<HistoryFormData>({
    visitDate: initialHistory.visit_date,
    symptoms: initialHistory.symptoms,
    diagnosis: initialHistory.diagnosis,
    treatment: initialHistory.treatment,
    doctorId: initialHistory.doctor_id
  });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const validateForm = (): string | null => {
    if (!formData.visitDate) {
      return 'Please select visit date';
    }
    
    if (!formData.symptoms.trim()) {
      return 'Please enter symptoms';
    }
    
    if (!formData.diagnosis.trim()) {
      return 'Please enter diagnosis';
    }

    if (!formData.treatment.trim()) {
      return 'Please enter treatment';
    }

    // Validate that visit date is not in the future
    const visitDate = new Date(formData.visitDate);
    const today = new Date();
    today.setHours(23, 59, 59, 999); // Set to end of today
    
    if (visitDate > today) {
      return 'Visit date cannot be in the future';
    }

    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      return;
    }

    try {
      setIsLoading(true);
      setError('');
      onSubmit(initialHistory.id, formData);
    } catch (err: any) {
      setError(err.message || 'An error occurred while updating medical history');
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'doctorId' ? (value === '' ? undefined : Number(value)) : value
    }));
    
    // Clear error when user starts typing
    if (error) {
      setError('');
    }
  };

  const resetForm = () => {
    setFormData({
      visitDate: initialHistory.visit_date,
      symptoms: initialHistory.symptoms,
      diagnosis: initialHistory.diagnosis,
      treatment: initialHistory.treatment,
      doctorId: initialHistory.doctor_id
    });
    setError('');
    setIsLoading(false);
  };

  return {
    // State
    formData,
    error,
    isLoading,
    // Functions
    handleSubmit,
    handleInputChange,
    resetForm,
    validateForm
  };
};
import { useState } from 'react';
import { HistoryFormData } from '../../../types/historyTypes';

export const useAddHistory = (
  patientName: string,
  onSubmit: (historyData: HistoryFormData) => void
) => {
  const [formData, setFormData] = useState<HistoryFormData>({
    visitDate: new Date().toISOString().split('T')[0], // Default to today's date
    symptoms: '',
    diagnosis: '',
    treatment: '',
    doctorId: undefined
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
      onSubmit(formData);
    } catch (err: any) {
      setError(err.message || 'An error occurred while adding medical history');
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
      visitDate: new Date().toISOString().split('T')[0],
      symptoms: '',
      diagnosis: '',
      treatment: '',
      doctorId: undefined
    });
    setError('');
    setIsLoading(false);
  };

  return {
    // State
    formData,
    error,
    isLoading,
    patientName,
    // Functions
    handleSubmit,
    handleInputChange,
    resetForm,
    validateForm
  };
};
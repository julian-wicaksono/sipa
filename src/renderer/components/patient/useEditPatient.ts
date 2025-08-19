import { useState, useEffect } from 'react';
import { Patient, PatientFormData } from '../../../types/patientTypes';

export const useEditPatient = (
  patient: Patient,
  onSubmit: (id: number, patientData: PatientFormData) => void
) => {
  const [formData, setFormData] = useState<PatientFormData>({
    fullname: '',
    nickname: '',
    birthdate: '',
    prefix: 62,
    phone_number: ''
  });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    // Pre-fill form with patient data
    setFormData({
      fullname: patient.fullname || '',
      nickname: patient.nickname || '',
      birthdate: patient.birthdate ? new Date(patient.birthdate).toISOString().split('T')[0] : '',
      prefix: patient.prefix || 62,
      phone_number: patient.phone_number || ''
    });
  }, [patient]);

  const validateForm = (): string | null => {
    if (!formData.fullname.trim()) {
      return 'Please enter patient full name';
    }
    
    if (!formData.birthdate) {
      return 'Please enter birth date';
    }

    // Validate that birth date is not in the future
    const birthDate = new Date(formData.birthdate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    if (birthDate > today) {
      return 'Birth date cannot be in the future';
    }

    // Validate age (must be reasonable)
    const age = today.getFullYear() - birthDate.getFullYear();
    if (age > 150) {
      return 'Please enter a valid birth date';
    }

    // Basic phone number validation if provided
    if (formData.phone_number.trim() && formData.phone_number.trim().length < 6) {
      return 'Please enter a valid phone number';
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
      onSubmit(patient.id, formData);
    } catch (err: any) {
      setError(err.message || 'An error occurred while updating patient');
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'prefix' ? parseInt(value) : value
    }));
    
    // Clear error when user starts typing
    if (error) {
      setError('');
    }
  };

  const resetForm = () => {
    setFormData({
      fullname: patient.fullname || '',
      nickname: patient.nickname || '',
      birthdate: patient.birthdate ? new Date(patient.birthdate).toISOString().split('T')[0] : '',
      prefix: patient.prefix || 62,
      phone_number: patient.phone_number || ''
    });
    setError('');
    setIsLoading(false);
  };

  return {
    // State
    formData,
    error,
    isLoading,
    patient,
    // Functions
    handleSubmit,
    handleChange,
    resetForm,
    validateForm
  };
};
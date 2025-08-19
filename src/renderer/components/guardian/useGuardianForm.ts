import { useState } from 'react';
import { GuardianFormData } from '../../../types/guardianTypes';

export const useGuardianForm = (
  initialData: GuardianFormData,
  onSubmitCallback: (data: GuardianFormData) => void
) => {
  const [formData, setFormData] = useState<GuardianFormData>(initialData);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const validateForm = (): string | null => {
    if (!formData.fullname.trim()) {
      return 'Please enter guardian full name';
    }
    
    if (!formData.phone_number.trim()) {
      return 'Please enter guardian phone number';
    }

    if (!formData.relation.trim()) {
      return 'Please specify guardian relation';
    }

    // Basic phone number validation
    const phoneRegex = /^[\d\-\+\(\)\s]+$/;
    if (!phoneRegex.test(formData.phone_number.trim())) {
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
      onSubmitCallback(formData);
    } catch (err: any) {
      setError(err.message || 'An error occurred while saving guardian information');
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (error) {
      setError('');
    }
  };

  const resetForm = () => {
    setFormData(initialData);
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
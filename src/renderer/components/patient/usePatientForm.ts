import { useState } from 'react';
import { PatientFormData } from '../../../types/patientTypes';
import { GuardianFormData } from '../../../types/guardianTypes';

export const usePatientForm = (onSubmit: (patient: PatientFormData, guardian?: GuardianFormData) => void) => {
  const [formData, setFormData] = useState<PatientFormData>({
    fullname: '',
    nickname: '',
    birthdate: '',
    prefix: 62,
    phone_number: ''
  });
  
  const [guardianData, setGuardianData] = useState<GuardianFormData>({
    fullname: '',
    occupation: '',
    phone_number: '',
    relation: ''
  });
  
  const [includeGuardian, setIncludeGuardian] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.fullname.trim()) {
      setError('Please enter patient full name');
      return;
    }
    
    if (!formData.birthdate) {
      setError('Please enter birth date');
      return;
    }

    if (includeGuardian) {
      if (!guardianData.fullname.trim()) {
        setError('Please enter guardian full name');
        return;
      }
      if (!guardianData.phone_number.trim()) {
        setError('Please enter guardian phone number');
        return;
      }
      if (!guardianData.relation.trim()) {
        setError('Please specify guardian relation');
        return;
      }
    }

    setError('');
    onSubmit(formData, includeGuardian ? guardianData : undefined);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'prefix' ? parseInt(value) : value
    }));
  };

  const handleGuardianInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setGuardianData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  return {
    // State
    formData,
    guardianData,
    includeGuardian,
    error,
    // Functions
    handleSubmit,
    handleInputChange,
    handleGuardianInputChange,
    setIncludeGuardian
  };
};
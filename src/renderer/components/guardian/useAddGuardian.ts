import { useGuardianForm } from './useGuardianForm';
import { GuardianFormData } from '../../../types/guardianTypes';

export const useAddGuardian = (
  patientId: number,
  onSubmit: (guardianData: GuardianFormData) => void
) => {
  const initialData: GuardianFormData = {
    fullname: '',
    occupation: '',
    phone_number: '',
    relation: ''
  };

  const handleSubmitCallback = async (data: GuardianFormData) => {
    onSubmit(data);
  };

  const guardianForm = useGuardianForm(initialData, handleSubmitCallback);

  return {
    ...guardianForm,
    patientId
  };
};
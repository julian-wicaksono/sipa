import { useGuardianForm } from './useGuardianForm';
import { GuardianFormData, Guardian } from '../../../types/guardianTypes';

export const useEditGuardian = (
  guardian: Guardian,
  relation: string,
  onSubmit: (guardianId: number, guardianData: GuardianFormData) => void
) => {
  const initialData: GuardianFormData = {
    fullname: guardian.fullname,
    occupation: guardian.occupation || '',
    phone_number: guardian.phone_number,
    relation: relation
  };

  const handleSubmitCallback = async (data: GuardianFormData) => {
    onSubmit(guardian.id, data);
  };

  const guardianForm = useGuardianForm(initialData, handleSubmitCallback);

  return {
    ...guardianForm,
    guardian
  };
};
import React from 'react';
import { useAddGuardian } from './useAddGuardian';
import { useEditGuardian } from './useEditGuardian';
import { GuardianFormData, Guardian, getRelationOptions } from '../../../types/guardianTypes';
import { useTranslation } from '../../translations';

interface PatientGuardianFormProps {
  patientId?: number;
  onSubmit?: (guardianData: GuardianFormData) => void;
  onCancel: () => void;
  editingGuardian?: Guardian;
  editingRelation?: string;
  onEditSubmit?: (guardianId: number, guardianData: GuardianFormData) => void;
}

const PatientGuardianForm: React.FC<PatientGuardianFormProps> = ({ 
  patientId, 
  onSubmit, 
  onCancel, 
  editingGuardian, 
  editingRelation, 
  onEditSubmit 
}) => {
  const { t } = useTranslation();
  const addHook = patientId && onSubmit ? useAddGuardian(patientId, onSubmit) : null;
  const editHook = editingGuardian && editingRelation && onEditSubmit ? 
    useEditGuardian(editingGuardian, editingRelation, onEditSubmit) : null;
  
  const {
    formData,
    error,
    isLoading,
    handleSubmit,
    handleInputChange
  } = editHook || addHook!;

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
      <div className="relative top-20 mx-auto p-5 border w-1/2 shadow-lg rounded-md bg-white">
        <h3 className="text-lg font-bold text-gray-900 mb-4">
          {editingGuardian ? t('guardian.editGuardian') : t('guardian.addGuardian')}
        </h3>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block mb-2 font-medium">{t('guardian.fullName')} *</label>
            <input
              type="text"
              name="fullname"
              value={formData.fullname}
              onChange={handleInputChange}
              className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder={t('guardian.fullName')}
              disabled={isLoading}
              required
            />
          </div>

          <div className="mb-4">
            <label className="block mb-2 font-medium">{t('guardian.occupation')}</label>
            <input
              type="text"
              name="occupation"
              value={formData.occupation}
              onChange={handleInputChange}
              className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder={t('guardian.occupation')}
              disabled={isLoading}
            />
          </div>

          <div className="mb-4">
            <label className="block mb-2 font-medium">{t('guardian.phoneNumber')} *</label>
            <input
              type="tel"
              name="phone_number"
              value={formData.phone_number}
              onChange={handleInputChange}
              className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder={t('guardian.phoneNumber')}
              disabled={isLoading}
              required
            />
          </div>

          <div className="mb-4">
            <label className="block mb-2 font-medium">{t('guardian.relation')} *</label>
            <select
              name="relation"
              value={formData.relation}
              onChange={handleInputChange}
              className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              disabled={isLoading}
              required
            >
              {getRelationOptions(t).map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          {error && <p className="text-red-500 mb-4 text-sm">{error}</p>}

          <div className="flex gap-2">
            <button
              type="submit"
              disabled={isLoading}
              className={`text-white px-4 py-2 rounded transition-colors flex-1 disabled:cursor-not-allowed ${
                editingGuardian 
                  ? 'bg-blue-500 hover:bg-blue-600 disabled:bg-blue-400' 
                  : 'bg-green-500 hover:bg-green-600 disabled:bg-green-400'
              }`}
            >
              {isLoading 
                ? (editingGuardian ? t('guardian.updating') : t('guardian.adding')) 
                : (editingGuardian ? t('guardian.editGuardian') : t('guardian.addGuardian'))}
            </button>
            <button
              type="button"
              onClick={onCancel}
              disabled={isLoading}
              className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600 transition-colors flex-1 disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              {t('patient.cancel')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PatientGuardianForm;